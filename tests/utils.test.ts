import { describe, expect, it } from 'vitest'
import type { CartItem, CartTotals } from '../types'
import { mergeCarts } from '../utils/cart'
import { discountPercent, formatPrice } from '../utils/format'
import { createOrderId } from '../utils/orders'
import { totalsWithShipping } from '../utils/shipping'
import { safeRedirect, validateCardNumber, validateEmail, validateExpiry, validateNewPassword, validatePhone } from '../utils/validation'

function item(sku: string, quantity: number): CartItem {
  return { productId: 'p', slug: 's', name: 'Ürün', image: '', sku, color: 'Siyah', size: 'M', unitPrice: 100, originalPrice: null, quantity }
}

describe('doğrulama', () => {
  it('e-posta', () => {
    expect(validateEmail('ad@ornek.com')).toBe('')
    expect(validateEmail('ad@ornek')).not.toBe('')
  })
  it('şifre en az 8 karakter, harf ve rakam ister', () => {
    expect(validateNewPassword('rüzgar12')).toBe('')
    expect(validateNewPassword('kisa1')).not.toBe('')
    expect(validateNewPassword('sadeceharf')).not.toBe('')
  })
  it('telefonun farklı yazımlarını kabul eder', () => {
    for (const v of ['0532 111 22 33', '+90 532 111 22 33', '5321112233']) expect(validatePhone(v)).toBe('')
    expect(validatePhone('0212 111 22 33')).not.toBe('')
  })
  it('kart numarasında Luhn kontrolü yapar', () => {
    expect(validateCardNumber('4242 4242 4242 4242')).toBe('')
    expect(validateCardNumber('4242 4242 4242 4241')).toBe('Kart numarası geçersiz.')
  })
  it('kart, ayın sonuna kadar geçerlidir', () => {
    const now = new Date(2026, 11, 25)
    expect(validateExpiry('12/26', now)).toBe('')
    expect(validateExpiry('11/26', now)).toBe('Kartın süresi dolmuş.')
    expect(validateExpiry('13/27', now)).not.toBe('')
  })
  it('yönlendirmede dış adresleri reddeder', () => {
    expect(safeRedirect('/sepet')).toBe('/sepet')
    expect(safeRedirect('//baska-site.com')).toBe('/hesabim')
    expect(safeRedirect('https://baska-site.com')).toBe('/hesabim')
  })
})

describe('sepet ve sipariş', () => {
  const totals: CartTotals = { subtotal: 500, discount: 100, shipping: 59.99, total: 459.99, itemCount: 2 }

  it('misafir sepetini birleştirirken büyük adedi korur', () => {
    const merged = mergeCarts([item('a', 1)], [item('a', 3), item('b', 1)])
    expect(merged.map((i) => [i.sku, i.quantity])).toEqual([['a', 3], ['b', 1]])
  })
  it('kargo yöntemine göre toplamı hesaplar', () => {
    expect(totalsWithShipping(totals, 'standart').total).toBe(459.99)
    expect(totalsWithShipping(totals, 'hizli').total).toBe(519.99)
    expect(totalsWithShipping(totals, 'magazadan-teslim').total).toBe(400)
  })
  it('sipariş numarası üretir', () => {
    expect(createOrderId(new Date('2026-12-25T12:00:00Z'))).toMatch(/^LD-261225-[A-Z2-9]{6}$/)
  })
})

describe('biçimlendirme', () => {
  it('fiyat ve indirim', () => {
    expect(formatPrice(1299.99)).toBe('1299.99 TL')
    expect(discountPercent(1000, 600)).toBe(40)
    expect(discountPercent(null, 600)).toBe(0)
  })
})
