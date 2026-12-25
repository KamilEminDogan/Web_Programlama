<script setup lang="ts">
import type { ProductListResponse, ProductSummary } from '~/types'

// CSR · Kullanıcının yorumları (Firestore) + ürün adları (Express)
useSeoMeta({ title: 'Yorumlarım', robots: 'noindex' })
const { $api } = useNuxtApp()
const toast = useToast()
const { listMine, remove } = useReviews()

const { data, status, error, refresh } = await useAsyncData('my-reviews', async () => {
  const reviews = await listMine()
  if (!reviews.length) return []
  const ids = reviews.map((r) => r.productId).slice(0, 60).join(',')
  const products = (await $api<ProductListResponse<ProductSummary>>('/api/products', { query: { ids, limit: 60 } })).data
  return reviews.map((review) => ({ review, product: products.find((p) => p.id === review.productId) }))
})

async function onRemove(id: string): Promise<void> {
  try {
    await remove(id)
    toast.info('Yorumunuz silindi.')
    await refresh()
  } catch {
    toast.error('Yorum silinemedi. Tekrar deneyin.')
  }
}
</script>

<template>
  <section>
    <h1>Yorumlarım</h1>
    <AtomSkeleton v-if="status === 'pending' && !data" height="120px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Yorumlar yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!data?.length" icon="star" title="Henüz yorum yazmadınız" text="Ürün sayfasındaki Yorum Yaz düğmesiyle başlayabilirsiniz." />
    <ul v-else class="my">
      <li v-for="{ review, product } in data" :key="review.id" class="panel">
        <NuxtLink v-if="product" :to="`/urun/${product.slug}`"><strong>{{ product.name }}</strong></NuxtLink>
        <AtomRating :value="review.rating" :size="18" />
        <p class="text-normal">{{ review.comment }}</p>
        <small>{{ formatDate(review.createdAt) }}</small>
        <AtomButton size="sm" variant="secondary" @click="onRemove(review.id)">Yorumu Sil</AtomButton>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.my {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}
.my li {
  display: grid;
  justify-items: start;
  gap: var(--space-2);
  overflow-wrap: anywhere;
}
.my p {
  margin: 0;
}
.my small {
  color: var(--color-text-muted);
}
</style>
