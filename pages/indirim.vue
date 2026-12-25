<script setup lang="ts">
// SSR · İndirimli ürünler: sabit sorgu onSale=true, kullanıcı ayrıca renk/beden/fiyat filtreleyebilir.
const { data: list, status, error: listError, refresh } = await useProductList('sale', () => ({ onSale: true }))

usePageSeo('İndirim', () => `İndirimli kadın, erkek ve çocuk ürünleri. ${list.value?.meta.total ?? ''} ürün indirimde.`)
</script>

<template>
  <div class="content">
    <MoleculeBreadcrumb :items="[{ label: 'İndirim' }]" />
    <header class="sale__hero">
      <h1 class="sale__title">İndirim</h1>
      <p class="sale__text">Seçili ürünlerde %50'ye varan indirim</p>
    </header>
    <OrganismProductListing :list="list" :loading="status === 'pending'" :failed="Boolean(listError)" @retry="refresh()" hide-on-sale />
  </div>
</template>

<style scoped>
.sale__hero {
  margin-bottom: var(--space-6);
  padding: var(--space-8);
  border-radius: var(--radius-lg);
  background: var(--color-sale);
  color: #fff;
}
.sale__text {
  margin: 0;
}
.sale__title {
  margin: var(--space-1) 0;
  font-size: clamp(40px, 6vw, 72px);
}
</style>
