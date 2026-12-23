import type { ProductListResponse, ProductQuery, ProductSummary } from '~/types'

export type ProductList = ProductListResponse<ProductSummary>

/**
 * Sayfanın sabit sorgusu (kategori, koleksiyon, arama…) + URL'deki filtrelerle ürün listesini getirir.
 * Anahtar sorguya bağlı olduğu için filtre/sıralama/sayfa değişince otomatik yeniden çeker.
 * Kullanım (sayfada): const { data, status } = await useProductList('kategori', () => ({ category: slug.value }))
 */
export function useProductList(keyPrefix: string, base: () => ProductQuery, limit = 24) {
  const { $api } = useNuxtApp()
  const { apiQuery } = useProductFilters()

  const query = computed<ProductQuery>(() => ({ limit, ...apiQuery.value, ...base() }))

  return useAsyncData(
    () => `${keyPrefix}:${JSON.stringify(query.value)}`,
    () => $api<ProductList>('/api/products', { query: { ...query.value } }),
  )
}
