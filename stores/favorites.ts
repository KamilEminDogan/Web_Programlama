import { defineStore } from 'pinia'

/** Favori ürün id'leri. Firestore: favorites/{uid}.productIds (useFavorites ile senkron). */
export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])

  const count = computed(() => productIds.value.length)

  function has(id: string): boolean {
    return productIds.value.includes(id)
  }

  function toggle(id: string): boolean {
    if (has(id)) {
      productIds.value = productIds.value.filter((p) => p !== id)
      return false
    }
    productIds.value = [...productIds.value, id]
    return true
  }

  function setAll(ids: string[]): void {
    productIds.value = [...new Set(ids)]
  }

  return { productIds, count, has, toggle, setAll }
})
