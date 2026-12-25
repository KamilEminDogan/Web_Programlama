/** 1299.99 -> "1299.99 TL" (hedef sitedeki yazım) */
export function formatPrice(value: number): string {
  return `${value.toFixed(2)} TL`
}

/** ISO tarih -> "25 Aralık 2026" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })
}

/** İndirim yüzdesi: (1000, 600) -> 40 */
export function discountPercent(original: number | null, current: number): number {
  if (!original || original <= current) return 0
  return Math.round(((original - current) / original) * 100)
}
