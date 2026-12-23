/**
 * Hedef sitedeki fiyat biçimi: "2299.99 TL" (binlik ayracı yok, ondalık nokta).
 * 1299.99 -> "1299.99 TL"
 */
export function formatPrice(value: number): string {
  return `${value.toFixed(2)} TL`
}

/** İndirim yüzdesi: (1000, 600) -> 40 */
export function discountPercent(original: number | null, current: number): number {
  if (!original || original <= current) return 0
  return Math.round(((original - current) / original) * 100)
}
