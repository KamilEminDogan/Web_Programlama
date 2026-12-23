import { useCartStore } from '~/stores/cart'

/** Ödeme adımları: sepet boşsa sepete geri gönderir. */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (cart.isEmpty) return navigateTo('/sepet')
})
