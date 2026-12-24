/** Express API'nin tüm başarılı yanıtları bu zarfla döner. */
export interface ApiResponse<T> {
  data: T
  meta?: ApiMeta
}

/** Sayfalama bilgisi (liste uçlarında). */
export interface ApiMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'

/** Hata yanıtı. HTTP durum kodu ile birlikte döner. */
export interface ApiError {
  error: {
    code: ApiErrorCode
    message: string
  }
}

/** Filtre panelinin seçenekleri (GET /api/products meta.facets). */
export interface ProductFacets {
  colors: Array<{ code: string; name: string; hex: string }>
  sizes: string[]
  priceMin: number
  priceMax: number
}

export interface ProductListMeta extends ApiMeta {
  facets: ProductFacets
}

/** GET /api/products yanıtının tamamı. ProductSummary product.ts'te; döngüsel import olmasın diye generic. */
export interface ProductListResponse<TItem> {
  data: TItem[]
  meta: ProductListMeta
}

export type SortOption = 'recommended' | 'newest' | 'price-asc' | 'price-desc' | 'best-seller'

/** GET /api/products sorgu parametreleri. */
export interface ProductQuery {
  ids?: string // virgülle ayrılmış ürün id'leri (favoriler)
  category?: string
  collection?: string
  campaign?: string
  q?: string
  color?: string
  size?: string
  minPrice?: number
  maxPrice?: number
  onSale?: boolean
  sort?: SortOption
  page?: number
  limit?: number
}
