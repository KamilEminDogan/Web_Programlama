import type { LocationQuery, LocationQueryRaw } from 'vue-router'
import type { PriceRange, ProductFilterState, ProductQuery, SortOption } from '~/types'

const SORTS: SortOption[] = ['recommended', 'newest', 'price-asc', 'price-desc', 'best-seller']

export const PRICE_RANGES: PriceRange[] = [
  { key: '0-250', label: '0 – 250 TL', max: 250 },
  { key: '250-500', label: '250 – 500 TL', min: 250, max: 500 },
  { key: '500-1000', label: '500 – 1.000 TL', min: 500, max: 1000 },
  { key: '1000-2000', label: '1.000 – 2.000 TL', min: 1000, max: 2000 },
  { key: '2000+', label: '2.000 TL ve üzeri', min: 2000 },
]

/** Bu sayfaya ait URL anahtarları; diğerleri (ör. arama için ?q=) korunur. */
const KEYS = ['sort', 'page', 'renk', 'beden', 'fiyat', 'indirim'] as const

type QueryValue = LocationQuery[string] | undefined

function str(v: QueryValue): string {
  const first = Array.isArray(v) ? v[0] : v
  return typeof first === 'string' ? first : ''
}
function list(v: QueryValue): string[] {
  return str(v)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function parseFilters(query: LocationQuery): ProductFilterState {
  const sort = str(query.sort)
  const page = Number(str(query.page))
  const price = str(query.fiyat)
  return {
    sort: SORTS.includes(sort as SortOption) ? (sort as SortOption) : 'recommended',
    page: Number.isInteger(page) && page > 0 ? page : 1,
    colors: list(query.renk),
    sizes: list(query.beden),
    price: PRICE_RANGES.some((r) => r.key === price) ? price : null,
    onSale: str(query.indirim) === '1',
  }
}

function serialize(state: ProductFilterState): LocationQueryRaw {
  return {
    sort: state.sort === 'recommended' ? undefined : state.sort,
    page: state.page > 1 ? String(state.page) : undefined,
    renk: state.colors.length ? state.colors.join(',') : undefined,
    beden: state.sizes.length ? state.sizes.join(',') : undefined,
    fiyat: state.price ?? undefined,
    indirim: state.onSale ? '1' : undefined,
  }
}

/**
 * Ürün listeleme filtreleri. Tek doğruluk kaynağı URL sorgusudur:
 * paylaşılabilir link, geri tuşu ve SSR aynı sonucu verir.
 * URL'de Türkçe anahtarlar (renk, beden, fiyat), API'de İngilizce (color, size, minPrice…).
 */
export function useProductFilters() {
  const route = useRoute()
  const router = useRouter()

  const state = computed(() => parseFilters(route.query))

  const apiQuery = computed<ProductQuery>(() => {
    const s = state.value
    const range = PRICE_RANGES.find((r) => r.key === s.price)
    const q: ProductQuery = { sort: s.sort, page: s.page }
    if (s.colors.length) q.color = s.colors.join(',')
    if (s.sizes.length) q.size = s.sizes.join(',')
    if (range?.min !== undefined) q.minPrice = range.min
    if (range?.max !== undefined) q.maxPrice = range.max
    if (s.onSale) q.onSale = true
    return q
  })

  const activeCount = computed(
    () => state.value.colors.length + state.value.sizes.length + (state.value.price ? 1 : 0) + (state.value.onSale ? 1 : 0),
  )

  /** Filtre değişince 1. sayfaya döner (page açıkça verilmedikçe). */
  function update(patch: Partial<ProductFilterState>): void {
    const next: ProductFilterState = { ...state.value, page: 1, ...patch }
    const rest = Object.fromEntries(Object.entries(route.query).filter(([k]) => !(KEYS as readonly string[]).includes(k)))
    void router.push({ query: { ...rest, ...serialize(next) } })
  }

  function toggleIn(listName: 'colors' | 'sizes', value: string): void {
    const current = state.value[listName]
    update({ [listName]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] })
  }

  return {
    state,
    apiQuery,
    activeCount,
    update,
    setSort: (sort: SortOption) => update({ sort }),
    setPage: (page: number) => update({ page }),
    toggleColor: (code: string) => toggleIn('colors', code),
    toggleSize: (size: string) => toggleIn('sizes', size),
    setPrice: (key: string | null) => update({ price: key }),
    setOnSale: (onSale: boolean) => update({ onSale }),
    clear: () => update({ colors: [], sizes: [], price: null, onSale: false }),
  }
}
