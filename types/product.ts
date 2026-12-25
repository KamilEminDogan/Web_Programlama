export type Gender = 'kadin' | 'erkek' | 'kiz-cocuk' | 'erkek-cocuk' | 'kiz-bebek' | 'erkek-bebek'

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | string

export interface ProductColor {
  code: string // ör. "siyah"
  name: string // ör. "Siyah"
  hex: string // ör. "#000000"
}

/** Renk + beden kombinasyonu; stok simüle edilir. */
export interface ProductVariant {
  sku: string
  color: string // ProductColor.code
  size: Size
  stock: number
}

export interface ProductImage {
  url: string
  alt: string
  color: string // hangi renge ait
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  gender: Gender
  categorySlug: string
  collectionSlug: string
  campaignSlugs: string[]
  price: number // güncel satış fiyatı (TL)
  originalPrice: number | null // indirim varsa eski fiyat
  colors: ProductColor[]
  sizes: Size[]
  variants: ProductVariant[]
  images: ProductImage[]
  rating: number // 0-5
  reviewCount: number
  tags: string[] // "yeni", "cok-satan" vb.
  fit?: string // "Slim Fit", "Oversize" ...
  material?: string
  createdAt: string // ISO tarih
  salesCount: number
}

/** Ürün listeleme ekranlarının URL'den okunan filtre durumu. */
export interface ProductFilterState {
  sort: import('./api').SortOption
  page: number
  colors: string[]
  sizes: string[]
  price: string | null // PriceRange.key
  onSale: boolean
}

export interface PriceRange {
  key: string
  label: string
  min?: number
  max?: number
}

/** Listeleme kartında kullanılan hafif ürün tipi. */
export type ProductSummary = Pick<
  Product,
  'id' | 'slug' | 'name' | 'price' | 'originalPrice' | 'colors' | 'images' | 'rating' | 'reviewCount' | 'tags'
>

/** Ürün listesi yanıtı (kart verisiyle). */
export type ProductList = import('./api').ProductListResponse<ProductSummary>
