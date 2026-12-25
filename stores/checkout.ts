import { defineStore } from 'pinia'
import type { Address, ShippingMethod } from '~/types'

/** Ödeme akışının adımlar arası durumu. Kart bilgisi burada (ve hiçbir yerde) tutulmaz. */
export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<Address | null>(null)
  const shippingMethod = ref<ShippingMethod>('standart')

  function setAddress(value: Address | null): void {
    address.value = value
  }
  function setShippingMethod(value: ShippingMethod): void {
    shippingMethod.value = value
  }
  function reset(): void {
    address.value = null
    shippingMethod.value = 'standart'
  }

  return { address, shippingMethod, setAddress, setShippingMethod, reset }
})
