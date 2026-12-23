<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

// SSR · Kampanyalar listesi
const { $api } = useNuxtApp()
const media = useMediaUrl()

const { data: campaigns, status, error, refresh } = await useAsyncData('campaigns', () =>
  $api<ApiResponse<Campaign[]>>('/api/campaigns').then((r) => r.data),
)

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

useSeoMeta({ title: 'Kampanyalar', description: 'Güncel kampanya ve indirimler.', ogTitle: 'Kampanyalar' })
</script>

<template>
  <div class="container">
    <MoleculeBreadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <h1 class="camps__title">Kampanyalar</h1>

    <div v-if="status === 'pending'" class="camps__grid">
      <AtomSkeleton v-for="i in 4" :key="i" aspect="16 / 7" />
    </div>
    <MoleculeEmptyState v-else-if="error" icon="info" title="Kampanyalar yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!campaigns?.length" icon="info" title="Şu an aktif kampanya yok" />

    <div v-else class="camps__grid">
      <NuxtLink v-for="c in campaigns" :key="c.slug" :to="`/kampanyalar/${c.slug}`" class="camp">
        <img :src="media(c.image)" :alt="c.title" loading="lazy" />
        <div class="camp__body">
          <AtomBadge variant="sale">{{ c.badge }}</AtomBadge>
          <h2 class="camp__title">{{ c.title }}</h2>
          <p class="camp__desc">{{ c.description }}</p>
          <p class="camp__date">Son gün: {{ formatDate(c.endsAt) }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.camps__title {
  margin: 0 0 var(--space-4);
  font-size: var(--fs-xl);
  text-transform: uppercase;
}
.camps__grid {
  display: grid;
  gap: var(--space-4);
}
.camp {
  display: block;
  border: 1px solid var(--color-border);
}
.camp img {
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
}
.camp__body {
  padding: var(--space-4);
}
.camp__title {
  margin: var(--space-2) 0 var(--space-1);
  font-size: var(--fs-lg);
}
.camp__desc,
.camp__date {
  margin: 0;
  font-size: var(--fs-sm);
}
.camp__date {
  margin-top: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--fs-xs);
}
@media (min-width: 768px) {
  .camps__grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
