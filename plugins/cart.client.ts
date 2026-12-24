import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'

const FAVORITES_KEY = 'dfk-favorites'

/** Tarayıcı açılışında sepeti ve favorileri localStorage'dan geri yükler (middleware'lerden önce). */
export default defineNuxtPlugin(() => {
  useCartStore().hydrateFromStorage()

  // Kalp ikonu SSR sayfalarında da var: hidrasyon bitmeden değişirse sunucu/istemci HTML'i uyuşmaz.
  onNuxtReady(loadFavorites)
})

function loadFavorites(): void {
  const favorites = useFavoritesStore()
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]')
    if (Array.isArray(saved)) favorites.setAll(saved.filter((id): id is string => typeof id === 'string'))
  } catch {
    /* bozuk kayıt: boş listeyle devam */
  }
  watch(
    () => favorites.productIds,
    (ids) => localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids)),
  )
}
