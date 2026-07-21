import type { ServiceRecord } from './service-search.js'
import type { ContentRecord } from './content-search.js'
export const toServiceDto = (item: ServiceRecord) => ({ id: item.id, name: item.name, city: item.city, sector: item.sector ?? undefined, serviceType: item.service_type, specialties: item.specialties, address: item.address, phone: item.phone ?? undefined, emergency: item.emergency, accessibility: item.accessibility, isDemo: item.is_demo, active: item.active, verifiedAt: item.verified_at ?? undefined })
export const toSourceDto = (item: ContentRecord) => ({ id: item.id, title: item.title, url: item.source_url ?? undefined, isDemo: item.is_demo })
