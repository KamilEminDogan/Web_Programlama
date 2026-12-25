<script setup lang="ts">
// CSR · Dinamik rota: sipariş onayı
definePageMeta({ middleware: ['auth'] })
useSeoMeta({ title: 'Siparişiniz alındı', robots: 'noindex' })
const route = useRoute()
const id = String(route.params.id)
const { get } = useOrders()
const { data: order, status, error, refresh } = await useAsyncData(`order-${id}`, () => get(id))
</script>

<template>
  <div class="container done">
    <AtomSkeleton v-if="status === 'pending'" height="240px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Sipariş yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!order" icon="info" title="Böyle bir sipariş bulunamadı">
      <AtomButton to="/hesabim/siparislerim">Siparişlerime Git</AtomButton>
    </MoleculeEmptyState>
    <template v-else>
      <header class="done__head">
        <span class="done__icon"><AtomIcon name="check" :size="32" /></span>
        <h1>Siparişiniz alındı</h1>
        <p>Sipariş numaranız <strong>{{ order.id }}</strong>. Durumunu Siparişlerim sayfasından izleyebilirsiniz.</p>
      </header>
      <OrganismOrderDetails :order="order" />
      <div class="done__actions">
        <AtomButton variant="secondary" to="/hesabim/siparislerim">Siparişlerim</AtomButton>
        <AtomButton to="/">Alışverişe Devam Et</AtomButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.done {
  max-width: 860px;
  padding-top: var(--space-8);
}
.done__head {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-8);
  text-align: center;
}
.done__head h1,
.done__head p {
  margin: 0;
}
.done__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-on-primary);
}
.done__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
</style>
