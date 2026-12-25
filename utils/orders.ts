import type { OrderStatus, PaymentMethod } from '~/types'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  hazirlaniyor: 'Hazırlanıyor',
  kargoda: 'Kargoda',
  'teslim-edildi': 'Teslim edildi',
  iptal: 'İptal edildi',
  iade: 'İade edildi',
}

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  kart: 'Kredi / banka kartı',
  'kapida-odeme': 'Kapıda ödeme',
}

/** Okunabilir ve çakışma ihtimali çok düşük sipariş numarası: LD-261225-4F7K2Q */
export function createOrderId(now = new Date()): string {
  const date = now.toISOString().slice(2, 10).replaceAll('-', '')
  const random = [...crypto.getRandomValues(new Uint8Array(6))].map((n) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('')
  return `LD-${date}-${random}`
}
