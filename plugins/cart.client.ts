import { useCartStore } from '~/stores/cart'

/** Tarayıcı açılışında sepeti localStorage'dan geri yükler (middleware'lerden önce çalışır). */
export default defineNuxtPlugin(() => {
  useCartStore().hydrateFromStorage()
})
