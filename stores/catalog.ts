import { defineStore } from 'pinia'
import type { ApiResponse, CategoryNode, MenuItem } from '~/types'

/** Sık kullanılan, nadiren değişen katalog verisi (menü, kategori ağacı) için önbellek. */
export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<MenuItem[]>([])
  const categoryTree = ref<CategoryNode[]>([])

  async function fetchMenu(): Promise<MenuItem[]> {
    if (menu.value.length) return menu.value
    const { $api } = useNuxtApp()
    const res = await $api<ApiResponse<MenuItem[]>>('/api/menu')
    menu.value = res.data
    return menu.value
  }

  async function fetchCategoryTree(): Promise<CategoryNode[]> {
    if (categoryTree.value.length) return categoryTree.value
    const { $api } = useNuxtApp()
    const res = await $api<ApiResponse<CategoryNode[]>>('/api/categories')
    categoryTree.value = res.data
    return categoryTree.value
  }

  return { menu, categoryTree, fetchMenu, fetchCategoryTree }
})
