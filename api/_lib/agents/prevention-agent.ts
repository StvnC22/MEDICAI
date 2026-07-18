import { searchApprovedContent, type ContentRecord } from '../health/content-search.js'
export async function findApprovedContent(message: string, shouldSearch: boolean): Promise<ContentRecord[]> { return shouldSearch ? searchApprovedContent(message.replace(/[^a-záéíóúñ ]/gi, ' ').split(/\s+/).filter(Boolean).slice(0, 4).join(' ')) : [] }
