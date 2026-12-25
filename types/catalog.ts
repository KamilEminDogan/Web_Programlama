import type { Gender } from './product'

export interface Category {
  id: string
  slug: string
  name: string
  parentSlug: string | null
  gender: Gender | null
  image?: string
  order: number
}

/** Ağaç halinde kategori (mega menü için). */
export interface CategoryNode extends Category {
  children: CategoryNode[]
}

/**
 * Lodos tek markalı bir mağaza; dökümandaki "marka" gereksinimi
 * adını rüzgârlardan alan koleksiyonlarla (Poyraz, Meltem, Karayel…) karşılanır.
 */
export interface Collection {
  id: string
  slug: string
  name: string
  description: string
  logoText: string
  bannerImage: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  badge: string // ör. "%40'a varan indirim"
  image: string
  startsAt: string
  endsAt: string
  conditions: string[]
}

export type BannerPlacement = 'home-hero' | 'home-grid' | 'category-top'

export interface Banner {
  id: string
  placement: BannerPlacement
  title: string
  subtitle?: string
  image: string
  mobileImage?: string
  link: string
  order: number
}

/** Fiziksel mağaza (Mağazalarımız sayfası). */
export interface Store {
  id: string
  name: string
  city: string
  district: string
  address: string
  phone: string
  hours: string
  lat: number
  lng: number
}

export interface MenuItem {
  label: string
  link: string
  highlight?: boolean
  children?: MenuItem[]
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'query'
  label: string
  link: string
}

/** GET /api/categories/:slug — breadcrumb yolu ile birlikte. */
export type CategoryDetail = CategoryNode & { path: Category[] }

/** Örnek veri üreticisinin (seed) elle yazılan ürün tanımı. */
export interface SeedProduct {
  name: string
  material: string
  /** "siyah" → çizim, "siyah=klasor/ad" → fotoğraf */
  colors: string[]
  fit?: string
}

/** Örnek veri üreticisinin (seed) kategori tanımı. */
export interface SeedCategory {
  parent: string
  slug: string
  name: string
  gender: Gender
  collection: string
  drawing: string
  sizes: string[]
  priceRange: [number, number]
  products: SeedProduct[]
}

/** Ana sayfa bölümü: tam genişlik görsel veya ikili satır. */
export type HomeBlock = { kind: 'full'; banner: Banner } | { kind: 'pair'; banners: Banner[] }
