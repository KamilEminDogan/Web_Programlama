import { defineStore } from 'pinia'
import type { CartItem, CartTotals } from '~/types'

const STORAGE_KEY = 'dfk-cart'
export const FREE_SHIPPING_LIMIT = 750
export const SHIPPING_FEE = 59.99

/**
 * Sepet durumu. Girişsiz kullanıcıda localStorage'da tutulur;
 * giriş yapıldığında Firestore carts/{uid} ile senkronize edilecek (useCart).
 */
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const totals = computed<CartTotals>(() => {
    const subtotal = items.value.reduce((sum, i) => sum + (i.originalPrice ?? i.unitPrice) * i.quantity, 0)
    const payable = items.value.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
    const shipping = payable === 0 || payable >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE
    return {
      subtotal: round(subtotal),
      discount: round(subtotal - payable),
      shipping,
      total: round(payable + shipping),
      itemCount: items.value.reduce((n, i) => n + i.quantity, 0),
    }
  })

  const isEmpty = computed(() => items.value.length === 0)

  function add(item: CartItem): void {
    const existing = items.value.find((i) => i.sku === item.sku)
    if (existing) existing.quantity += item.quantity
    else items.value.push({ ...item })
    persist()
  }

  function updateQuantity(sku: string, quantity: number): void {
    const item = items.value.find((i) => i.sku === sku)
    if (!item) return
    if (quantity <= 0) remove(sku)
    else {
      item.quantity = quantity
      persist()
    }
  }

  function remove(sku: string): void {
    items.value = items.value.filter((i) => i.sku !== sku)
    persist()
  }

  function clear(): void {
    items.value = []
    persist()
  }

  function setItems(list: CartItem[]): void {
    items.value = list
    persist()
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) items.value = JSON.parse(raw) as CartItem[]
    } catch {
      items.value = []
    }
  }

  function persist(): void {
    if (!import.meta.client) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    } catch {
      /* gizli sekme vb. durumlarda sessizce geç */
    }
  }

  return { items, totals, isEmpty, add, updateQuantity, remove, clear, setItems, hydrateFromStorage }
})

function round(n: number): number {
  return Math.round(n * 100) / 100
}
