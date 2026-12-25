import { useCheckoutStore } from '~/stores/checkout'

/** Kargo ve ödeme adımları: adres seçilmeden (ör. sayfa yenilenince) adres adımına geri gönderir. */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  if (!useCheckoutStore().address) return navigateTo('/odeme/adres')
})
