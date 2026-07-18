import type { HealthService, Priority } from '@/types'

export const PRIORITY_LABELS: Record<Priority, string> = {
  EMERGENCY: 'Emergencia',
  PRIORITY: 'Prioridad alta',
  ROUTINE: 'Atención programable',
  PREVENTIVE: 'Prevención',
}

export const DEMO_SERVICES: HealthService[] = [
  {
    id: 'demo-centro-norte', name: 'Centro de Salud Demostración Norte', city: 'Manta', sector: 'Norte',
    serviceType: 'Atención primaria', specialties: ['Medicina general', 'Control preventivo'],
    address: 'Dirección demostrativa — sustituir por dato oficial', phone: 'No configurado', emergency: false,
    accessibility: ['Acceso sin escalones', 'Atención para adultos mayores'], isDemo: true, verifiedAt: '2026-07-01',
  },
  {
    id: 'demo-emergencia-centro', name: 'Punto de Emergencia Demostración Centro', city: 'Manta', sector: 'Centro',
    serviceType: 'Emergencia', specialties: ['Atención de emergencia'],
    address: 'Dirección demostrativa — sustituir por dato oficial', phone: 'No configurado', emergency: true,
    accessibility: ['Silla de ruedas'], isDemo: true, verifiedAt: '2026-07-01',
  },
]

export const QUICK_PROMPTS = [
  'Necesito encontrar un centro para control preventivo.',
  'Ayúdame a entender un trámite de cita.',
  'Necesito orientación para un adulto mayor.',
]
