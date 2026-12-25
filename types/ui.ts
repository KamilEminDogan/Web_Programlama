import type { MaybeRefOrGetter } from 'vue'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
  duration: number
}

export type ModalName = 'login' | 'address' | 'quick-view' | 'size-guide' | null

export type DrawerName = 'mini-cart' | 'menu' | 'filters' | 'search' | 'product-info' | null

export type IconName =
  | 'search'
  | 'user'
  | 'heart'
  | 'heart-filled'
  | 'bag'
  | 'close'
  | 'menu'
  | 'chevron-down'
  | 'chevron-up'
  | 'chevron-left'
  | 'chevron-right'
  | 'filter'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'check'
  | 'truck'
  | 'store'
  | 'info'
  | 'star'
  | 'pin'
  | 'edit'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

/** Ürün ızgarası görünümü (listeleme sayfasındaki "GÖRÜNÜM 1 2 3"). */
export type GridView = 'editorial' | 2 | 4

/** Ürün detayındaki bilgi panelinin bölümleri. */
export type ProductInfoKey = 'bilgi' | 'degerlendirme' | 'odeme' | 'teslimat'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface FooterGroup {
  title: string
  links: Array<{ label: string; to: string }>
}

/** Beden tablosu modalının içeriği. */
export interface SizeTable {
  columns: string[]
  rows: string[][]
}

/** URL sorgusundaki tek bir değer (vue-router biçimi). */
export type QueryValue = string | null | Array<string | null> | undefined

export interface PageSeoOptions {
  image?: MaybeRefOrGetter<string | undefined>
  /** Arama motorlarında listelenmesin (ör. arama sonuçları). */
  noindex?: boolean
}
