<script setup lang="ts">
// CSR · Ödeme 2. adım: teslimat yöntemi. Seçim özet tutarını anında değiştirir.
import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'

definePageMeta({ middleware: ['checkout-address'] })
const cart = useCartStore()
const checkout = useCheckoutStore()

const method = computed({
  get: () => checkout.shippingMethod,
  set: (v: string) => {
    const option = SHIPPING_OPTIONS.find((o) => o.value === v)
    if (option) checkout.setShippingMethod(option.value)
  },
})
</script>

<template>
  <section class="step">
    <h1>Nasıl teslim edelim?</h1>
    <div v-for="o in SHIPPING_OPTIONS" :key="o.value" class="panel step__option" :class="{ 'step__option--on': o.value === method }">
      <AtomRadio v-model="method" name="kargo" :value="o.value">
        <span class="step__label"><strong>{{ o.label }}</strong> <span>{{ o.description }}</span></span>
      </AtomRadio>
      <strong>{{ (o.fee ?? cart.totals.shipping) ? formatPrice(o.fee ?? cart.totals.shipping) : 'Ücretsiz' }}</strong>
    </div>
    <div class="step__actions">
      <AtomButton variant="secondary" to="/odeme/adres">Adrese Dön</AtomButton>
      <AtomButton to="/odeme/odeme-bilgileri">Ödemeye Geç</AtomButton>
    </div>
  </section>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-4);
}
.step h1 {
  margin: 0;
}
.step__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}
.step__option--on {
  border-color: var(--color-primary);
}
.step__label {
  display: grid;
}
.step__label span {
  color: var(--color-text-muted);
}
.step__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
}
</style>
