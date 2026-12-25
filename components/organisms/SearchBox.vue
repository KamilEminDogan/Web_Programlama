<script setup lang="ts">
// Tam ekran arama: cinsiyet sekmeleri, arama satırı, yazarken güncellenen öneriler ve ürünler.
import { useUiStore } from '~/stores/ui'
import type { ApiResponse, ProductListResponse, ProductSummary, SearchSuggestion } from '~/types'

const ui = useUiStore()
const route = useRoute()
const { $api } = useNuxtApp()

const isOpen = computed(() => ui.activeDrawer === 'search')
const tabs = [
  { label: 'Tümü', category: undefined },
  { label: 'Erkek', category: 'erkek' },
  { label: 'Kadın', category: 'kadin' },
  { label: 'Çocuk|Bebek', category: 'cocuk' },
]
const category = ref<string>()
const query = ref('')
const debounced = useDebounce(query, 300)
const products = ref<ProductSummary[]>([])
const suggestions = ref<SearchSuggestion[]>([])
const status = ref<'loading' | 'ready' | 'error'>('loading')
let requestId = 0

async function load(): Promise<void> {
  const id = ++requestId
  const q = debounced.value.trim() || undefined
  status.value = 'loading'
  try {
    const [list, sug] = await Promise.all([
      $api<ProductListResponse<ProductSummary>>('/api/products', { query: { q, category: category.value, limit: 12 } }),
      q ? $api<ApiResponse<SearchSuggestion[]>>('/api/search/suggestions', { query: { q } }) : null,
    ])
    if (id !== requestId) return // daha yeni bir arama başladı
    products.value = list.data
    suggestions.value = (sug?.data ?? []).filter((s) => s.type !== 'product').slice(0, 5)
    status.value = 'ready'
  } catch {
    if (id === requestId) status.value = 'error'
  }
}
watch([isOpen, debounced, category], ([open]) => {
  if (open) void load()
})

function close(): void {
  if (isOpen.value) ui.closeDrawer()
}
async function submit(q: string): Promise<void> {
  close()
  await navigateTo({ path: '/arama', query: { q } })
}
function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') close()
}
watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
watch(() => route.fullPath, close)
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="search">
        <div v-if="isOpen" class="search" role="dialog" aria-modal="true" aria-label="Arama">
          <div class="search__tabs">
            <button v-for="t in tabs" :key="t.label" type="button" class="search__tab" :class="{ 'search__tab--active': t.category === category }" @click="category = t.category">
              {{ t.label }}
            </button>
          </div>
          <MoleculeSearchBar v-model="query" @submit="submit" @close="close" />

          <div class="search__results">
            <p v-if="suggestions.length" class="search__suggestions">
              <NuxtLink v-for="s in suggestions" :key="s.link" :to="s.link">{{ s.label }}</NuxtLink>
            </p>
            <MoleculeEmptyState v-if="status === 'error'" icon="info" title="Ürünler yüklenemedi">
              <AtomButton variant="secondary" @click="load">Tekrar Dene</AtomButton>
            </MoleculeEmptyState>
            <template v-else>
              <p class="search__title">{{ query.trim() ? 'Bulunan ürünler' : 'İlginizi çekebilecek ürünler' }}</p>
              <OrganismProductGrid :products="products" :loading="status === 'loading' && !products.length" class="search__grid" />
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.search {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
  padding: 56px 15px 0;
  background: var(--color-bg);
}
.search__tabs {
  display: flex;
  gap: 35px;
  margin-bottom: 36px;
}
.search__tab {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 14px;
  font-weight: 300;
  line-height: 21px;
}
.search__tab--active {
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.search__results {
  flex: 1;
  overflow-y: auto;
  padding: 24px 0;
}
.search__suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin: 0 0 20px;
  font-size: 12px;
  font-weight: 500;
}
.search__suggestions a:hover {
  text-decoration: underline;
}
.search__title {
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 400;
}
@media (min-width: 1024px) {
  .search__grid.grid {
    column-gap: 76px;
  }
}
.search-enter-active,
.search-leave-active {
  transition: height 0.3s;
}
.search-enter-from,
.search-leave-to {
  height: 0;
}
</style>
