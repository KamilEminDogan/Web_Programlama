<script setup lang="ts">
import type { ApiResponse, Collection } from '~/types'

// SSR · Dinamik rota: /koleksiyon/:slug — dökümandaki "marka sayfası" karşılığı.
const route = useRoute()
const { $api } = useNuxtApp()
const media = useMediaUrl()
const slug = String(route.params.slug)

const { data: collection, error } = await useAsyncData(`collection-${slug}`, () =>
  $api<ApiResponse<Collection>>(`/api/collections/${slug}`).then((r) => r.data),
)
if (error.value || !collection.value) {
  throw toPageError(error.value, 'Koleksiyon bulunamadı')
}

const { data: list, status, error: listError, refresh } = await useProductList('collection', () => ({ collection: slug }))
const { data: all } = await useAsyncData('collections', () =>
  $api<ApiResponse<Collection[]>>('/api/collections').then((r) => r.data),
)

usePageSeo(
  () => `${collection.value?.name} Koleksiyonu`,
  () => collection.value?.description ?? '',
  { image: () => media(collection.value?.bannerImage) },
)
</script>

<template>
  <div v-if="collection" class="content">
    <MoleculeBreadcrumb :items="[{ label: 'Koleksiyonlar' }, { label: collection.name }]" />

    <header class="col__hero">
      <img :src="media(collection.bannerImage)" :alt="collection.name" class="col__img" />
      <div class="col__text">
        <h1 class="col__title">{{ collection.logoText }}</h1>
        <p>{{ collection.description }}</p>
      </div>
    </header>

    <nav v-if="all?.length" class="col__others" aria-label="Diğer koleksiyonlar">
      <NuxtLink
        v-for="c in all"
        :key="c.slug"
        :to="`/koleksiyon/${c.slug}`"
        class="col__chip"
        :class="{ 'col__chip--active': c.slug === slug }"
      >
        {{ c.name }}
      </NuxtLink>
    </nav>

    <OrganismProductListing :list="list" :loading="status === 'pending'" :failed="Boolean(listError)" @retry="refresh()" />
  </div>
</template>

<style scoped>
.col__hero {
  position: relative;
  margin-bottom: var(--space-4);
}
.col__img {
  width: 100%;
  border-radius: var(--radius-lg);
  aspect-ratio: 16 / 7;
  object-fit: cover;
}
.col__text {
  position: absolute;
  left: var(--space-6);
  bottom: var(--space-6);
  max-width: 420px;
  padding: var(--space-4);
  background: var(--color-bg);
  border-radius: var(--radius);
}
.col__title {
  margin: 0 0 var(--space-1);
  font-size: var(--fs-2xl);
}
.col__text p {
  margin: 0;
  font-size: var(--fs-sm);
}
.col__others {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  margin-bottom: var(--space-4);
}
.col__chip {
  flex-shrink: 0;
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-border);
  font-weight: 600;
  font-size: var(--fs-sm);
}
.col__chip--active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-on-primary);
}
@media (max-width: 767px) {
  .col__text {
    position: static;
    max-width: none;
    padding: var(--space-3) 0 0;
  }
}
</style>
