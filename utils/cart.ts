import type { CartItem } from '~/types'

/** Misafir sepetini hesaptakiyle birleştirir; aynı ürün iki tarafta varsa büyük adet kalır. */
export function mergeCarts(remote: CartItem[], local: CartItem[]): CartItem[] {
  const merged = new Map(remote.map((item) => [item.sku, { ...item }]))
  for (const item of local) {
    const existing = merged.get(item.sku)
    if (existing) existing.quantity = Math.max(existing.quantity, item.quantity)
    else merged.set(item.sku, { ...item })
  }
  return [...merged.values()]
}
