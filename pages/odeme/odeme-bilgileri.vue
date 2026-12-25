<script setup lang="ts">
// CSR · Ödeme 3. adım: ödeme yöntemi (simülasyon) → sipariş Firestore'a yazılır → sepet boşalır → onay sayfası.
import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'
import type { PaymentMethod } from '~/types'

definePageMeta({ middleware: ['checkout-address'] })
const cart = useCartStore()
const checkout = useCheckoutStore()
const toast = useToast()
const { create } = useOrders()
const loading = ref(false)

async function pay(paymentMethod: PaymentMethod): Promise<void> {
  if (!checkout.address || loading.value) return
  loading.value = true
  try {
    const order = await create({
      items: cart.items,
      totals: totalsWithShipping(cart.totals, checkout.shippingMethod),
      address: checkout.address,
      shippingMethod: checkout.shippingMethod,
      paymentMethod,
    })
    // Önce sayfadan ayrıl, sonra sepeti boşalt: özet alanı bir an boş görünmesin
    await navigateTo(`/siparis-onay/${order.id}`, { replace: true })
    cart.clear()
    checkout.reset()
  } catch {
    toast.error('Sipariş oluşturulamadı. Bağlantınızı kontrol edip tekrar deneyin.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section>
    <h1>Nasıl ödeyeceksiniz?</h1>
    <div class="panel"><OrganismPaymentForm :loading="loading" @pay="pay" /></div>
    <p><NuxtLink to="/odeme/kargo"><u>Teslimat seçimine dön</u></NuxtLink></p>
  </section>
</template>

<style scoped>
h1 {
  margin-top: 0;
}
</style>
