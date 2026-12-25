<script setup lang="ts">
// Sipariş içeriği: ürünler, adres, teslimat, ödeme ve toplam. Onay ve sipariş detay sayfalarında kullanılır.
import type { Order } from '~/types'

const props = defineProps<{ order: Order }>()
const media = useMediaUrl()
const shippingLabel = computed(() => SHIPPING_OPTIONS.find((o) => o.value === props.order.shippingMethod)?.label ?? '')
</script>

<template>
  <div class="od">
    <ul class="panel od__items">
      <li v-for="i in order.items" :key="i.sku">
        <NuxtLink :to="`/urun/${i.slug}`"><img :src="media(i.image)" :alt="i.name" width="72" height="96" /></NuxtLink>
        <div>
          <NuxtLink :to="`/urun/${i.slug}`"><strong>{{ i.name }}</strong></NuxtLink>
          <p>{{ i.color }}, {{ i.size }}, {{ i.quantity }} adet</p>
        </div>
        <AtomPrice :value="i.unitPrice * i.quantity" size="sm" />
      </li>
    </ul>
    <div class="panel od__info">
      <div><h2>Teslimat</h2><MoleculeAddressText :address="order.address" /><p>{{ shippingLabel }}</p></div>
      <div><h2>Ödeme</h2><p>{{ PAYMENT_LABELS[order.paymentMethod] }}</p><MoleculeCartTotals :totals="order.totals" /></div>
    </div>
  </div>
</template>

<style scoped>
.od {
  display: grid;
  gap: var(--space-4);
}
.od__items {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  list-style: none;
}
.od__items li {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  align-items: center;
  gap: var(--space-4);
}
.od__items img {
  border-radius: var(--radius);
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.od p {
  margin: var(--space-1) 0;
  font-size: var(--fs-sm);
}
.od__info {
  display: grid;
  gap: var(--space-6);
}
.od__info h2 {
  margin: 0 0 var(--space-3);
  font-size: var(--fs-lg);
}
@media (min-width: 768px) {
  .od__info {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
