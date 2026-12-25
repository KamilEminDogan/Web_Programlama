<script setup lang="ts">
// CSR · Siparişler listesi
useSeoMeta({ title: 'Siparişlerim', robots: 'noindex' })
const media = useMediaUrl()
const { list } = useOrders()
const { data: orders, status, error, refresh } = await useAsyncData('orders', list)
</script>

<template>
  <section>
    <h1>Siparişlerim</h1>
    <AtomSkeleton v-if="status === 'pending'" height="140px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Siparişler yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!orders?.length" icon="truck" title="Henüz siparişiniz yok">
      <AtomButton to="/kampanyalar/yeni-sezon">Yeni Gelenlere Bak</AtomButton>
    </MoleculeEmptyState>
    <ul v-else class="orders">
      <li v-for="o in orders" :key="o.id">
        <NuxtLink :to="`/hesabim/siparislerim/${o.id}`" class="panel order">
          <span class="order__text">
            <strong>{{ o.id }}</strong>
            <span>{{ formatDate(o.createdAt) }}, {{ o.totals.itemCount }} ürün</span>
            <AtomBadge variant="light">{{ ORDER_STATUS_LABELS[o.status] }}</AtomBadge>
          </span>
          <span class="order__images">
            <img v-for="i in o.items.slice(0, 3)" :key="i.sku" :src="media(i.image)" :alt="i.name" width="54" height="72" />
          </span>
          <AtomPrice :value="o.totals.total" />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.orders {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}
.order {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
}
.order:hover {
  border-color: var(--color-primary);
}
.order__text {
  display: grid;
  flex: 1 1 220px;
  justify-items: start;
  gap: var(--space-1);
  font-size: var(--fs-sm);
}
.order__images {
  display: flex;
  gap: var(--space-1);
}
.order__images img {
  aspect-ratio: 3 / 4;
  object-fit: cover;
}
</style>
