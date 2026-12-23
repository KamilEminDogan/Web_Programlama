<script setup lang="ts">
import { useCatalogStore } from '~/stores/catalog'
import type { ApiResponse, Category, CategoryNode } from '~/types'

// SSR · Dinamik catch-all rota: /kategori/kadin, /kategori/kadin/kadin-elbise
// Hedef sitedeki düzen: üstte ortalı alt kategori bağlantıları (TÜMÜNÜ GÖR · …),
// altında başlık + GÖRÜNÜM + FİLTRELER, ardından ürünler.
// Filtre, sıralama, sayfa, görünüm URL'de: ?renk=siyah&beden=M&fiyat=250-500&sort=price-asc&page=2&gorunum=1
type CategoryDetail = CategoryNode & { path: Category[] }

const route = useRoute()
const { $api } = useNuxtApp()
const catalog = useCatalogStore()

const segments = computed(() => {
  const p = route.params.slug
  return Array.isArray(p) ? p : [p]
})
const slug = computed(() => segments.value[segments.value.length - 1] ?? '')

const { data: category, error } = await useAsyncData(
  () => `category-${slug.value}`,
  () => $api<ApiResponse<CategoryDetail>>(`/api/categories/${slug.value}`).then((r) => r.data),
)
if (error.value || !category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
}

const { data: tree } = await useAsyncData('category-tree', () => catalog.fetchCategoryTree(), { default: () => [] })
const { data: list, status } = await useProductList('category', () => ({ category: slug.value }))

const path = computed(() => category.value?.path ?? [])
const urlOf = (slugs: string[]): string => `/kategori/${slugs.join('/')}`

function findNode(nodes: CategoryNode[], target: string): CategoryNode | undefined {
  for (const n of nodes) {
    if (n.slug === target) return n
    const found = findNode(n.children, target)
    if (found) return found
  }
  return undefined
}

/** Alt kategori satırı: kategorinin alt kategorileri; yaprak kategoride kardeşleri (seçili olan vurgulu). */
const subnav = computed(() => {
  const slugs = path.value.map((c) => c.slug)
  const node = findNode(tree.value ?? [], slug.value)
  if (node?.children.length) {
    return { allLink: urlOf(slugs), items: node.children.map((c) => ({ label: c.name, to: urlOf([...slugs, c.slug]), active: false })) }
  }
  const parentSlugs = slugs.slice(0, -1)
  const parent = parentSlugs.length ? findNode(tree.value ?? [], parentSlugs[parentSlugs.length - 1] ?? '') : undefined
  return {
    allLink: parentSlugs.length ? urlOf(parentSlugs) : urlOf(slugs),
    items: (parent?.children ?? []).map((c) => ({ label: c.name, to: urlOf([...parentSlugs, c.slug]), active: c.slug === slug.value })),
  }
})

const title = computed(() => {
  const last = path.value[path.value.length - 1]
  const parent = path.value[path.value.length - 2]
  return last ? (parent && last.gender ? `${parent.name} ${last.name}` : last.name) : ''
})

useSeoMeta({
  title: () => title.value,
  description: () => `${title.value} modelleri ve fiyatları. ${list.value?.meta.total ?? ''} ürün.`,
  ogTitle: () => title.value,
})
</script>

<template>
  <div class="content cat">
    <nav v-if="subnav.items.length" class="cat__subs" aria-label="Alt kategoriler">
      <NuxtLink :to="subnav.allLink" class="cat__sub" :class="{ 'cat__sub--active': !subnav.items.some((i) => i.active) }">
        Tümünü Gör
      </NuxtLink>
      <NuxtLink v-for="c in subnav.items" :key="c.to" :to="c.to" class="cat__sub" :class="{ 'cat__sub--active': c.active }">
        {{ c.label }}
      </NuxtLink>
    </nav>

    <OrganismProductListing :list="list" :loading="status === 'pending'" :title="title" />
  </div>
</template>

<style scoped>
.cat {
  padding-top: var(--space-4);
}
.cat__subs {
  display: flex;
  gap: var(--space-6);
  overflow-x: auto;
  padding: var(--space-3) 0;
  scrollbar-width: none;
  text-transform: uppercase;
}
.cat__subs::-webkit-scrollbar {
  display: none;
}
.cat__sub {
  flex-shrink: 0;
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
}
.cat__sub:hover,
.cat__sub--active {
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (min-width: 1024px) {
  .cat__subs {
    justify-content: center;
  }
}
</style>
