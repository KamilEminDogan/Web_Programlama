<script setup lang="ts">
// SSR · /arama?q=mont (+ filtreler). Boş sorguda öneri ekranı.
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const { data: list, status } = await useProductList('search', () => ({ q: q.value || undefined }))

useSeoMeta({
  title: () => (q.value ? `"${q.value}" arama sonuçları` : 'Arama'),
  description: () => `${q.value} için ${list.value?.meta.total ?? 0} ürün bulundu.`,
  robots: 'noindex, follow',
})

const popular = ['mont', 'elbise', 'jean', 'sweatshirt', 'tişört', 'kaban']
</script>

<template>
  <div class="content search">
    <MoleculeBreadcrumb :items="[{ label: 'Arama' }]" />

    <template v-if="q">
      <h1 class="search__title">“{{ q }}” için arama sonuçları</h1>
      <OrganismProductListing :list="list" :loading="status === 'pending'">
      </OrganismProductListing>
    </template>

    <MoleculeEmptyState v-else icon="search" title="Ne aramıştınız?" text="Popüler aramalardan birini deneyin.">
      <div class="search__popular">
        <AtomButton v-for="p in popular" :key="p" variant="secondary" size="sm" :to="`/arama?q=${encodeURIComponent(p)}`">
          {{ p }}
        </AtomButton>
      </div>
    </MoleculeEmptyState>
  </div>
</template>

<style scoped>
.search__title {
  margin: 0 0 var(--space-4);
  font-size: var(--fs-xl);
}
.search__popular {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
}
</style>
