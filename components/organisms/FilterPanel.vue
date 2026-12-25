<script setup lang="ts">
// Filtre çekmecesi içeriği: sırala, beden, renk, fiyat, fırsat. Seçimler taslakta tutulur, "UYGULA" ile URL'ye yazılır.
import type { ProductFacets, ProductFilterState, SelectOption, SortOption } from '~/types'

const props = withDefaults(defineProps<{ facets: ProductFacets; hideOnSale?: boolean }>(), { hideOnSale: false })

const filters = useProductFilters()

const SORT_OPTIONS: Array<SelectOption & { value: SortOption }> = [
  { value: 'recommended', label: 'Önerilen' },
  { value: 'newest', label: 'Yeni gelenler' },
  { value: 'best-seller', label: 'Çok satanlar' },
  { value: 'price-desc', label: 'Fiyat (azalan)' },
  { value: 'price-asc', label: 'Fiyat (artan)' },
]
const PREVIEW = 5

// Taslak: URL durumu değiştikçe (ör. panel açılınca, temizlenince) yeniden kopyalanır
const draft = reactive<ProductFilterState>({ ...filters.state.value })
watch(
  () => filters.state.value,
  (s) => Object.assign(draft, { ...s, colors: [...s.colors], sizes: [...s.sizes] }),
  { immediate: true },
)

const showAll = reactive({ sizes: false, colors: false })
const sizes = computed(() => (showAll.sizes ? props.facets.sizes : props.facets.sizes.slice(0, PREVIEW)))
const colors = computed(() => (showAll.colors ? props.facets.colors : props.facets.colors.slice(0, PREVIEW)))
const priceRanges = computed(() =>
  PRICE_RANGES.filter((r) => (r.min ?? 0) <= props.facets.priceMax && (r.max ?? Infinity) >= props.facets.priceMin),
)

function toggle(list: string[], value: string): void {
  const i = list.indexOf(value)
  if (i >= 0) list.splice(i, 1)
  else list.push(value)
}

const sortModel = computed({
  get: () => draft.sort,
  set: (v: string) => {
    const found = SORT_OPTIONS.find((o) => o.value === v)
    if (found) draft.sort = found.value
  },
})
const priceModel = computed({
  get: () => draft.price ?? '',
  set: (v: string) => (draft.price = v || null),
})

function apply(): void {
  filters.update({ sort: draft.sort, colors: [...draft.colors], sizes: [...draft.sizes], price: draft.price, onSale: draft.onSale })
}

defineExpose({ apply })
</script>

<template>
  <div class="fp">
    <section class="fp__row fp__row--sort">
      <h3 class="fp__label">Sırala</h3>
      <div class="fp__options">
        <AtomRadio v-for="o in SORT_OPTIONS" :key="o.value" v-model="sortModel" name="sirala" :value="o.value">{{ o.label }}</AtomRadio>
      </div>
    </section>

    <section v-if="facets.sizes.length" class="fp__row">
      <h3 class="fp__label">Beden</h3>
      <div class="fp__options">
        <AtomCheckbox v-for="s in sizes" :key="s" class="text-normal" :model-value="draft.sizes.includes(s)" @update:model-value="toggle(draft.sizes, s)">
          {{ s }}
        </AtomCheckbox>
        <button v-if="facets.sizes.length > PREVIEW" type="button" class="fp__more" @click="showAll.sizes = !showAll.sizes">
          {{ showAll.sizes ? '− Daha az göster' : '+ Daha fazla göster' }}
        </button>
      </div>
    </section>

    <section v-if="facets.colors.length" class="fp__row">
      <h3 class="fp__label">Renk</h3>
      <div class="fp__options">
        <AtomCheckbox
          v-for="c in colors"
          :key="c.code"
          class="text-normal"
          :model-value="draft.colors.includes(c.code)"
          @update:model-value="toggle(draft.colors, c.code)"
        >
          {{ c.name }}
        </AtomCheckbox>
        <button v-if="facets.colors.length > PREVIEW" type="button" class="fp__more" @click="showAll.colors = !showAll.colors">
          {{ showAll.colors ? '− Daha az göster' : '+ Daha fazla göster' }}
        </button>
      </div>
    </section>

    <section v-if="priceRanges.length" class="fp__row">
      <h3 class="fp__label">Fiyat</h3>
      <div class="fp__options">
        <AtomRadio v-model="priceModel" name="fiyat" value="">Tümü</AtomRadio>
        <AtomRadio v-for="r in priceRanges" :key="r.key" v-model="priceModel" name="fiyat" :value="r.key">{{ r.label }}</AtomRadio>
      </div>
    </section>

    <section v-if="!hideOnSale" class="fp__row">
      <h3 class="fp__label">Fırsatlar</h3>
      <div class="fp__options">
        <AtomCheckbox v-model="draft.onSale" class="text-normal">İndirimli ürünler</AtomCheckbox>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fp {
  padding-top: 32px;
}
.fp__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 50px;
}
.fp__label {
  margin: 0;
  font-size: 12px;
  font-weight: 300;
  text-align: center;
}
.fp__options {
  display: grid;
  gap: 12px;
  justify-items: start;
}
.fp__options :deep(.checkbox) {
  align-items: center;
  line-height: 17px;
}
.fp__options :deep(.checkbox__box),
.fp__options :deep(.radio__dot) {
  width: 16px;
  height: 16px;
}
.fp__options :deep(.radio) {
  line-height: 16px;
}
.fp__row--sort .fp__options {
  gap: 8px;
}
.fp__row--sort :deep(.radio) {
  font-size: 10px;
}
.fp__more {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  font-weight: 400;
}
</style>
