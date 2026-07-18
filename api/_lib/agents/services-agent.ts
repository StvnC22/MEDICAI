import type { Triage } from '../schemas/triage.schema.js'
import { searchServices, type ServiceRecord } from '../health/service-search.js'
export async function findServices(triage: Triage, shouldSearch: boolean): Promise<ServiceRecord[]> { if (!shouldSearch && triage.priority !== 'EMERGENCY') return []; return searchServices({ city: triage.city, sector: triage.sector, type: triage.recommendedServiceType, emergency: triage.priority === 'EMERGENCY' }) }
