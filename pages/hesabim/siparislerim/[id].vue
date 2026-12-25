<script setup lang="ts">
// CSR · Dinamik rota: sipariş detayı
const route = useRoute()
const id = String(route.params.id)
useSeoMeta({ title: `Sipariş ${id}`, robots: 'noindex' })
const { get } = useOrders()
const { data: order, status, error, refresh } = await useAsyncData(`order-${id}`, () => get(id))
</script>

<template>
  <section>
    <p><NuxtLink to="/hesabim/siparislerim"><u>Siparişlerime dön</u></NuxtLink></p>
    <AtomSkeleton v-if="status === 'pending'" height="240px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Sipariş yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!order" icon="info" title="Böyle bir sipariş bulunamadı" />
    <template v-else>
      <h1>Sipariş {{ order.id }}</h1>
      <p class="detail__meta">
        <AtomBadge variant="sale">{{ ORDER_STATUS_LABELS[order.status] }}</AtomBadge> {{ formatDate(order.createdAt) }}
      </p>
      <OrganismOrderDetails :order="order" />
    </template>
  </section>
</template>

<style scoped>
.detail__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
</style>
