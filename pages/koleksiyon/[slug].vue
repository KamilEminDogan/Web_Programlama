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
  throw createError({ statusCode: 404, statusMessage: 'Koleksiyon bulunamadı', fatal: true })
}

const { data: list, status } = await useProductList('collection', () => ({ collection: slug }))
const { data: all } = await useAsyncData('collections', () =>
  $api<ApiResponse<Collection[]>>('/api/collections').then((r) => r.data),
)

useSeoMeta({
  title: () => `${collection.value?.name} Koleksiyonu`,
  description: () => collection.value?.description ?? '',
  ogTitle: () => `${collection.value?.name} Koleksiyonu`,
  ogImage: () => media(collection.value?.bannerImage),
})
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

    <OrganismProductListing :list="list" :loading="status === 'pending'" />
  </div>
</template>

<style scoped>
.col__hero {
  position: relative;
  margin-bottom: var(--space-4);
}
.col__img {
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
}
.col__text {
  position: absolute;
  left: var(--space-6);
  bottom: var(--space-6);
  max-width: 420px;
  padding: var(--space-4);
  background: rgba(255, 255, 255, 0.92);
}
.col__title {
  margin: 0 0 var(--space-1);
  font-size: var(--fs-2xl);
  letter-spacing: 0.08em;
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
