<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

// SSR · Dinamik rota: kampanya detayı + kampanyalı ürünler (filtrelenebilir)
const route = useRoute()
const { $api } = useNuxtApp()
const media = useMediaUrl()
const slug = String(route.params.slug)

const { data: campaign, error } = await useAsyncData(`campaign-${slug}`, () =>
  $api<ApiResponse<Campaign>>(`/api/campaigns/${slug}`).then((r) => r.data),
)
if (error.value || !campaign.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
}

const { data: list, status } = await useProductList('campaign', () => ({ campaign: slug }))
const showConditions = ref(false)

useSeoMeta({
  title: () => campaign.value?.title ?? 'Kampanya',
  description: () => `${campaign.value?.badge} – ${campaign.value?.description}`,
  ogTitle: () => campaign.value?.title ?? '',
  ogImage: () => media(campaign.value?.image),
})
</script>

<template>
  <div v-if="campaign" class="content">
    <MoleculeBreadcrumb :items="[{ label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" />

    <header class="camp__hero">
      <img :src="media(campaign.image)" :alt="campaign.title" />
      <div class="camp__hero-text">
        <AtomBadge variant="sale">{{ campaign.badge }}</AtomBadge>
        <h1>{{ campaign.title }}</h1>
        <p>{{ campaign.description }}</p>
      </div>
    </header>

    <MoleculeAccordion v-model:open="showConditions" title="Kampanya Koşulları" class="camp__conditions">
      <ul>
        <li v-for="c in campaign.conditions" :key="c">{{ c }}</li>
      </ul>
    </MoleculeAccordion>

    <OrganismProductListing :list="list" :loading="status === 'pending'" />
  </div>
</template>

<style scoped>
.camp__hero {
  position: relative;
}
.camp__hero img {
  width: 100%;
  aspect-ratio: 16 / 6;
  object-fit: cover;
}
.camp__hero-text {
  padding: var(--space-4) 0;
}
.camp__hero-text h1 {
  margin: var(--space-2) 0 var(--space-1);
  font-size: var(--fs-2xl);
  text-transform: uppercase;
}
.camp__hero-text p {
  margin: 0;
}
.camp__conditions {
  margin-bottom: var(--space-6);
}
@media (min-width: 768px) {
  .camp__hero-text {
    position: absolute;
    left: var(--space-8);
    bottom: var(--space-8);
    max-width: 420px;
    padding: var(--space-6);
    background: rgba(255, 255, 255, 0.92);
  }
}
</style>
