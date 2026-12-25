<script setup lang="ts">
// Ortak listeleme düzeni — hedef sitedeki gibi:
//   [BAŞLIK]                                   GÖRÜNÜM 1 2 3   FİLTRELER (n)
//   ürün ızgarası (varsayılan editoryal) · sayfalama
// Filtreler masaüstünde de sağdan açılan çekmecede; "UYGULA" ile uygulanır.
// Görünüm seçimi URL'de (?gorunum=1|2|3), veriler sayfadan prop olarak gelir.
import { useUiStore } from '~/stores/ui'
import type { GridView, ProductListResponse, ProductSummary } from '~/types'

withDefaults(
  defineProps<{
    list: ProductListResponse<ProductSummary> | null | undefined
    loading?: boolean
    failed?: boolean
    hideOnSale?: boolean
    title?: string
  }>(),
  { loading: false, failed: false, hideOnSale: false, title: undefined },
)

const emit = defineEmits<{ retry: [] }>()

const ui = useUiStore()
const route = useRoute()
const router = useRouter()
const filters = useProductFilters()

// GÖRÜNÜM: 1 = küçük (4 sütun), 2 = orta (2 sütun), 3 = editoryal (hedef sitenin varsayılanı)
const VIEWS: Record<string, GridView> = { '1': 4, '2': 2, '3': 'editorial' }
const viewKey = computed(() => {
  const v = typeof route.query.gorunum === 'string' ? route.query.gorunum : '3'
  return v in VIEWS ? v : '3'
})
const view = computed<GridView>(() => VIEWS[viewKey.value] ?? 'editorial')
function setView(key: string): void {
  void router.replace({ query: { ...route.query, gorunum: key === '3' ? undefined : key } })
}

const filtersOpen = computed(() => ui.activeDrawer === 'filters')
const panel = ref<{ apply: () => void } | null>(null)

function applyFilters(): void {
  panel.value?.apply()
  ui.closeDrawer()
}
function clearFilters(): void {
  filters.clear()
}
function goToPage(p: number): void {
  filters.setPage(p)
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="listing">
    <div class="listing__toolbar">
      <h1 v-if="title" class="listing__title">{{ title }}</h1>
      <span v-else />
      <div class="listing__tools">
        <div class="listing__views" role="group" aria-label="Görünüm">
          <span class="listing__views-label">Görünüm</span>
          <button
            v-for="k in ['1', '2', '3']"
            :key="k"
            type="button"
            class="listing__view"
            :class="{ 'listing__view--active': k === viewKey }"
            :aria-pressed="k === viewKey"
            @click="setView(k)"
          >
            {{ k }}
          </button>
        </div>
        <button type="button" class="listing__filters-btn" @click="ui.openDrawer('filters')">
          Filtreler<span v-if="filters.activeCount.value"> ({{ filters.activeCount.value }})</span>
        </button>
      </div>
    </div>

    <MoleculeEmptyState v-if="failed" icon="info" title="Ürünler yüklenemedi" text="Bağlantınızı kontrol edip tekrar deneyin.">
      <AtomButton variant="secondary" @click="emit('retry')">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <OrganismProductGrid v-else :products="list?.data ?? []" :loading="loading && !list" :view="view">
      <template #empty>
        <MoleculeEmptyState icon="search" title="Aradığınız kriterlere uygun ürün bulunamadı">
          <AtomButton v-if="filters.activeCount.value" variant="secondary" @click="clearFilters">Filtreleri Temizle</AtomButton>
        </MoleculeEmptyState>
      </template>
    </OrganismProductGrid>

    <MoleculePagination v-if="list && !failed" :page="list.meta.page" :total-pages="list.meta.totalPages" @update:page="goToPage" />

    <MoleculeDrawer :open="filtersOpen" side="right" width="480px" title="Filtreler" @close="ui.closeDrawer()">
      <template #head>
        <button type="button" class="listing__clear" @click="clearFilters">Filtreleri Temizle</button>
      </template>
      <OrganismFilterPanel v-if="list" ref="panel" :facets="list.meta.facets" :hide-on-sale="hideOnSale" />
      <template #footer>
        <AtomButton block @click="applyFilters">Uygula</AtomButton>
      </template>
    </MoleculeDrawer>
  </div>
</template>

<style scoped>
.listing__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: 16px;
  margin: 24px 0;
  text-transform: uppercase;
}
.listing__title {
  margin: 0;
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
}
.listing__tools {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: var(--fs-sm);
}
.listing__views {
  display: none;
  align-items: center;
  gap: 0;
}
.listing__view,
.listing__filters-btn,
.listing__clear {
  border: 0;
  background: none;
  padding: 0;
  color: inherit;
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
  text-transform: uppercase;
}
.listing__view {
  width: 18px;
}
.listing__view--active {
  font-weight: 700;
}
.listing__filters-btn {
  font-weight: var(--fw-regular);
}
.listing__clear {
  font-size: 14px;
  font-weight: 400;
}
@media (min-width: 768px) {
  .listing__views {
    display: flex;
  }
}
</style>
