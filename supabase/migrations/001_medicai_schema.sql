create extension if not exists pgcrypto;

create table public.profiles (
  clerk_user_id text primary key,
  display_name text,
  phone text,
  city text,
  sector text,
  font_scale numeric(3,2) not null default 1 check (font_scale between .9 and 1.35),
  high_contrast boolean not null default false,
  speech_enabled boolean not null default true,
  role text not null default 'CITIZEN' check (role in ('CITIZEN','OPERATOR','ADMIN')),
  deactivated_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.conversations (
  id uuid primary key default gen_random_uuid(), clerk_user_id text not null references public.profiles(clerk_user_id), title text not null default 'Nueva orientación', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.messages (
  id uuid primary key default gen_random_uuid(), conversation_id uuid not null references public.conversations(id) on delete cascade,
  role text not null check (role in ('USER','ASSISTANT','SYSTEM')), content text not null check (char_length(content) <= 5000), metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create table public.health_cases (
  id uuid primary key default gen_random_uuid(), clerk_user_id text not null references public.profiles(clerk_user_id), conversation_id uuid references public.conversations(id) on delete set null,
  priority text not null check (priority in ('EMERGENCY','PRIORITY','ROUTINE','PREVENTIVE')), priority_score integer not null check (priority_score between 0 and 100), status text not null default 'OPEN' check (status in ('OPEN','IN_REVIEW','FOLLOW_UP','CLOSED')),
  reason text not null, summary text, warning_signs jsonb not null default '[]'::jsonb, requires_human_review boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.health_services (
  id uuid primary key default gen_random_uuid(), name text not null, city text not null, sector text, service_type text not null, specialties text[] not null default '{}',
  address text not null, phone text, emergency boolean not null default false, accessibility text[] not null default '{}', source_url text not null,
  verified_at timestamptz, active boolean not null default false, is_demo boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.approved_health_content (
  id uuid primary key default gen_random_uuid(), title text not null, body text not null, topic text not null, source_url text not null,
  approval_status text not null default 'DRAFT' check (approval_status in ('DRAFT','APPROVED','REJECTED')), active boolean not null default false, is_demo boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.case_followups (
  id uuid primary key default gen_random_uuid(), case_id uuid not null references public.health_cases(id) on delete cascade,
  type text not null check (type in ('confirm_attention','send_reminder','human_review','close_case','reopen_case')), status text not null default 'PENDING' check (status in ('PENDING','PROCESSING','COMPLETED','FAILED')),
  scheduled_at timestamptz not null, processed_at timestamptz, processed_by text, attempt_count integer not null default 0, outcome text, created_at timestamptz not null default now()
);
create table public.case_actions (
  id uuid primary key default gen_random_uuid(), case_id uuid not null references public.health_cases(id) on delete cascade, actor_clerk_user_id text, action text not null, note text, created_at timestamptz not null default now()
);
create table public.case_reviews (
  id uuid primary key default gen_random_uuid(), case_id uuid not null references public.health_cases(id) on delete cascade, requested_by text not null references public.profiles(clerk_user_id), assigned_to text,
  status text not null default 'PENDING' check (status in ('PENDING','ASSIGNED','COMPLETED','CANCELLED')), resolution_note text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.emergency_contacts (
  id uuid primary key default gen_random_uuid(), country text not null default 'Ecuador', city text, label text not null, phone text not null, source_url text not null, verified_at timestamptz, active boolean not null default false, is_demo boolean not null default false, created_at timestamptz not null default now()
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(), actor_clerk_user_id text, action text not null, target_type text not null, target_id text, metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create table public.ai_runs (
  id uuid primary key default gen_random_uuid(), case_id uuid references public.health_cases(id) on delete set null, conversation_id uuid references public.conversations(id) on delete set null,
  response_id text, model text not null, duration_ms integer, status text not null check (status in ('SUCCEEDED','FAILED')), safety_flags text[] not null default '{}', created_at timestamptz not null default now()
);

create function public.set_updated_at() returns trigger language plpgsql security invoker set search_path = public as $$ begin new.updated_at = now(); return new; end; $$;
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger conversations_updated before update on public.conversations for each row execute function public.set_updated_at();
create trigger health_cases_updated before update on public.health_cases for each row execute function public.set_updated_at();
create trigger health_services_updated before update on public.health_services for each row execute function public.set_updated_at();
create trigger health_content_updated before update on public.approved_health_content for each row execute function public.set_updated_at();
create trigger case_reviews_updated before update on public.case_reviews for each row execute function public.set_updated_at();

create function public.prevent_self_role_change() returns trigger language plpgsql security invoker set search_path = public as $$ begin if (select auth.jwt()->>'sub') = old.clerk_user_id and new.role is distinct from old.role then raise exception 'role cannot be changed by the citizen'; end if; return new; end; $$;
create trigger profiles_role_guard before update on public.profiles for each row execute function public.prevent_self_role_change();
