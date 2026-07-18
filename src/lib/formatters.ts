import { formatDistanceToNow, format } from 'date-fns'
import { es } from 'date-fns/locale'

export const relativeDate = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true, locale: es })
export const shortDate = (date: string) => format(new Date(date), 'd MMM yyyy, HH:mm', { locale: es })
