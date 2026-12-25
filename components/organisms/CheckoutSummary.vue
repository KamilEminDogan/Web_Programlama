<script setup lang="ts">
// Ödeme adımlarının yanındaki sipariş özeti: ürünler, teslimat adresi, seçilen kargoya göre toplam.
import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'

const cart = useCartStore()
const checkout = useCheckoutStore()
const media = useMediaUrl()
const totals = computed(() => totalsWithShipping(cart.totals, checkout.shippingMethod))
</script>

<template>
  <section class="panel summary" aria-label="Sipariş özeti">
    <h2>Sipariş özeti</h2>
    <ul class="summary__items">
      <li v-for="i in cart.items" :key="i.sku">
        <img :src="media(i.image)" alt="" width="56" height="75" />
        <span>
          <strong>{{ i.name }}</strong>
          <small>{{ i.color }}, {{ i.size }}, {{ i.quantity }} adet</small>
        </span>
        <AtomPrice :value="i.unitPrice * i.quantity" size="sm" />
      </li>
    </ul>
    <MoleculeAddressText v-if="checkout.address" :address="checkout.address" />
    <MoleculeCartTotals :totals="totals" />
  </section>
</template>

<style scoped>
.summary {
  display: grid;
  gap: var(--space-4);
}
.summary h2 {
  margin: 0;
  font-size: var(--fs-xl);
}
.summary__items {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.summary__items li {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  align-items: center;
  gap: var(--space-3);
}
.summary__items img {
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.summary__items span {
  display: grid;
  font-size: var(--fs-sm);
}
.summary__items small {
  color: var(--color-text-muted);
}
</style>
