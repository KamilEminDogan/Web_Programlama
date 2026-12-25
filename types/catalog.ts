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
 * DeFacto tek markalı bir site; dökümandaki "marka" gereksinimi
 * alt koleksiyonlarla (DeFacto Fit, Basic, Lisanslı ürünler vb.) karşılanır.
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

export type BannerPlacement = 'home-hero' | 'home-grid' | 'home-drop' | 'category-top'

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

/** Ana sayfa bölümü: tek geniş görsel veya yan yana iki görsel. */
export type HomeBlock = { kind: 'full'; banner: Banner } | { kind: 'pair'; banners: Banner[] }

/** Örnek veri üreticisinin (seed) kategori tanımı. */
export interface SeedCategory {
  slug: string
  name: string
  gender: Gender
  types: string[]
  sizes: string[]
  priceRange: [number, number]
}
