import type { CartTotals, ShippingMethod, ShippingOption } from '~/types'

export const SHIPPING_OPTIONS: ShippingOption[] = [
  { value: 'standart', label: 'Standart kargo', description: '2–4 iş gününde adresinizde', fee: null },
  { value: 'hizli', label: 'Hızlı kargo', description: 'Ertesi iş günü adresinizde', fee: 119.99 },
  { value: 'magazadan-teslim', label: 'Mağazadan teslim', description: 'Size en yakın mağazadan 2 iş günü içinde alın', fee: 0 },
]

/** Seçilen teslimat yöntemine göre kargo ücretini ve genel toplamı yeniden hesaplar. */
export function totalsWithShipping(totals: CartTotals, method: ShippingMethod): CartTotals {
  // fee null ise sepetteki standart kural geçerlidir (sınırın üstünde ücretsiz)
  const shipping = SHIPPING_OPTIONS.find((o) => o.value === method)?.fee ?? totals.shipping
  return { ...totals, shipping, total: Math.round((totals.total - totals.shipping + shipping) * 100) / 100 }
}
