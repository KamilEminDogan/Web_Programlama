export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
  duration: number
}

export type ModalName = 'login' | 'address' | 'quick-view' | 'size-guide' | null

export type DrawerName = 'mini-cart' | 'menu' | 'filters' | 'size-select' | 'product-info' | null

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

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

/** Ürün ızgarası görünümü (listeleme sayfasındaki "GÖRÜNÜM 1 2 3"). */
export type GridView = 'editorial' | 2 | 4

export interface BreadcrumbItem {
  label: string
  to?: string
}
