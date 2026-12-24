<script setup lang="ts">
import { useFavoritesStore } from '~/stores/favorites'
import type { ProductListResponse, ProductSummary } from '~/types'

// CSR · Favori id'leri store'dan (Firestore ile eşlenir), ürün bilgileri Express'ten gelir.
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })

const PAGE_LIMIT = 60 // API'nin tek istekte verdiği üst sınır
const { $api } = useNuxtApp()
const favorites = useFavoritesStore()

const { data, status, error, refresh } = await useAsyncData(
  'favorites',
  async () => {
    const ids = [...favorites.productIds]
    const chunks = Array.from({ length: Math.ceil(ids.length / PAGE_LIMIT) }, (_, i) =>
      ids.slice(i * PAGE_LIMIT, (i + 1) * PAGE_LIMIT),
    )
    const pages = await Promise.all(
      chunks.map((chunk) =>
        $api<ProductListResponse<ProductSummary>>('/api/products', { query: { ids: chunk.join(','), limit: PAGE_LIMIT } }),
      ),
    )
    return pages.flatMap((p) => p.data)
  },
  { default: () => [] as ProductSummary[], watch: [() => favorites.productIds] },
)

/** Son eklenen en üstte; kalbi kaldırılan ürün yeni yanıt beklenmeden listeden düşer. */
const products = computed(() =>
  [...favorites.productIds].reverse().flatMap((id) => data.value.find((p) => p.id === id) ?? []),
)
</script>

<template>
  <section>
    <h1>Favorilerim <small v-if="favorites.count">({{ favorites.count }})</small></h1>
    <MoleculeEmptyState v-if="error" icon="info" title="Favoriler yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <OrganismProductGrid v-else :products="products" :loading="status === 'pending' && !products.length">
      <template #empty>
        <MoleculeEmptyState icon="heart" title="Henüz favoriniz yok" text="Beğendiğiniz ürünlerde kalbe dokunun.">
          <AtomButton variant="secondary" to="/kategori/kadin">Ürünlere Göz At</AtomButton>
        </MoleculeEmptyState>
      </template>
    </OrganismProductGrid>
  </section>
</template>
