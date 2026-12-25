import type { Product } from './product'
import type { Address } from './user'

/** Firestore: carts/{uid}.items[] — girişsiz kullanıcıda localStorage. */
export interface CartItem {
  productId: string
  slug: string
  name: string
  image: string
  sku: string
  color: string
  size: string
  unitPrice: number
  originalPrice: number | null
  quantity: number
}

export interface CartTotals {
  subtotal: number
  discount: number
  shipping: number
  total: number
  itemCount: number
}

export type ShippingMethod = 'standart' | 'hizli' | 'magazadan-teslim'

/** fee null: standart kural (ücretsiz kargo sınırı) geçerli. */
export interface ShippingOption {
  value: ShippingMethod
  label: string
  description: string
  fee: number | null
}

export type PaymentMethod = 'kart' | 'kapida-odeme'

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal' | 'iade'

/** Firestore: orders/{id} */
export interface Order {
  id: string
  uid: string
  items: CartItem[]
  totals: CartTotals
  address: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  status: OrderStatus
  createdAt: string
}

/** Ödeme formu (simülasyon; kart bilgisi hiçbir yere kaydedilmez). */
export interface PaymentForm {
  cardHolder: string
  cardNumber: string
  expiry: string
  cvc: string
}

export type CreateOrderInput = Pick<Order, 'items' | 'totals' | 'address' | 'shippingMethod' | 'paymentMethod'>

export type CheckoutStep = 'adres' | 'kargo' | 'odeme-bilgileri'

export interface AddToCartInput {
  product: Product
  color: string
  size: string
  quantity?: number
}
