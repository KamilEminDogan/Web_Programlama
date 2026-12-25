<script setup lang="ts">
// SSR · İndirimli ürünler: sabit sorgu onSale=true, kullanıcı ayrıca renk/beden/fiyat filtreleyebilir.
const { data: list, status, error: listError, refresh } = await useProductList('sale', () => ({ onSale: true }))

usePageSeo('İndirim', () => `İndirimli kadın, erkek ve çocuk ürünleri. ${list.value?.meta.total ?? ''} ürün indirimde.`)
</script>

<template>
  <div class="content">
    <MoleculeBreadcrumb :items="[{ label: 'İndirim' }]" />
    <header class="sale__hero">
      <p class="sale__eyebrow">Sezon sonu</p>
      <h1 class="sale__title">İndirim</h1>
      <p class="sale__text">Seçili ürünlerde %50'ye varan indirim</p>
    </header>
    <OrganismProductListing :list="list" :loading="status === 'pending'" :failed="Boolean(listError)" @retry="refresh()" hide-on-sale />
  </div>
</template>

<style scoped>
.sale__hero {
  margin-bottom: var(--space-6);
  padding: var(--space-8) var(--space-4);
  background: var(--color-sale);
  color: #fff;
  text-align: center;
  text-transform: uppercase;
}
.sale__eyebrow,
.sale__text {
  margin: 0;
  font-size: var(--fs-sm);
  letter-spacing: 0.1em;
}
.sale__title {
  margin: var(--space-1) 0;
  font-size: 40px;
}
</style>
