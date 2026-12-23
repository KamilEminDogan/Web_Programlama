<script setup lang="ts">
import type { ApiResponse, BreadcrumbItem, Category, CategoryNode, Product, ProductSummary } from '~/types'

// SSR · Dinamik rota: /urun/:slug?renk=siyah
// Seçili renk URL'de tutulur: paylaşılan link aynı rengi açar, SSR doğru görselleri basar.
type CategoryDetail = CategoryNode & { path: Category[] }

const route = useRoute()
const router = useRouter()
const { $api } = useNuxtApp()
const media = useMediaUrl()
const config = useRuntimeConfig()
const slug = String(route.params.slug)

const { data: product, error } = await useAsyncData(`product-${slug}`, () =>
  $api<ApiResponse<Product>>(`/api/products/${slug}`).then((r) => r.data),
)
if (error.value || !product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}

// Breadcrumb için kategori yolu ve benzer ürünler paralel çekilir; hata olursa sayfa yine açılır.
const { data: extra } = await useAsyncData(`product-extra-${slug}`, async () => {
  const p = product.value
  if (!p) return { path: [] as Category[], similar: [] as ProductSummary[] }
  const [cat, similar] = await Promise.allSettled([
    $api<ApiResponse<CategoryDetail>>(`/api/categories/${p.categorySlug}`),
    $api<ApiResponse<ProductSummary[]>>(`/api/products/${p.slug}/similar`, { query: { limit: 12 } }),
  ])
  return {
    path: cat.status === 'fulfilled' ? cat.value.data.path : [],
    similar: similar.status === 'fulfilled' ? similar.value.data : [],
  }
})

/** Varsayılan renk: URL'deki, yoksa stoğu olan ilk renk. */
const color = computed<string>({
  get: () => {
    const p = product.value
    if (!p) return ''
    const q = typeof route.query.renk === 'string' ? route.query.renk : ''
    if (p.colors.some((c) => c.code === q)) return q
    const inStock = p.colors.find((c) => p.variants.some((v) => v.color === c.code && v.stock > 0))
    return inStock?.code ?? p.colors[0]?.code ?? ''
  },
  set: (code) => {
    void router.replace({ query: { ...route.query, renk: code } })
  },
})

const breadcrumb = computed<BreadcrumbItem[]>(() => {
  const path = extra.value?.path ?? []
  const items: BreadcrumbItem[] = path.map((c, i) => ({
    label: c.name,
    to: `/kategori/${path.slice(0, i + 1).map((x) => x.slug).join('/')}`,
  }))
  if (product.value) items.push({ label: product.value.name })
  return items
})

// --- SEO ---
const p = product.value
const firstImage = computed(() => media(product.value?.images.find((i) => i.color === color.value)?.url))
useSeoMeta({
  title: () => product.value?.name ?? 'Ürün',
  description: () => `${product.value?.name} – ${formatPrice(product.value?.price ?? 0)}. ${product.value?.description ?? ''}`,
  ogTitle: () => product.value?.name ?? '',
  ogDescription: () => product.value?.description ?? '',
  ogImage: () => firstImage.value,
  ogType: 'website',
})
useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/urun/${slug}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.name,
        sku: p.id,
        description: p.description,
        image: p.images.slice(0, 3).map((i) => media(i.url)),
        aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'TRY',
          price: p.price,
          availability: p.variants.some((v) => v.stock > 0) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        },
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: () =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumb.value.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.label,
            item: b.to ? `${config.public.siteUrl}${b.to}` : undefined,
          })),
        }),
    },
  ],
})
</script>

<template>
  <div v-if="product" class="pdp">
    <!-- Masaüstü: galeri iki sütunu kaplar, bilgiler galerinin ilk satırındaki boş sağ hücreye oturur -->
    <div class="pdp__main">
      <OrganismProductGallery :images="product.images" :color="color" :name="product.name" class="pdp__gallery" />
      <div class="pdp__info">
        <OrganismProductPurchase v-model:color="color" :product="product" />
      </div>
    </div>

    <div class="content">
      <OrganismProductCarousel title="Benzer Ürünler" :products="extra?.similar ?? []" />
    </div>

    <OrganismSizeGuideModal :gender="product.gender" />
  </div>
</template>

<style scoped>
.pdp__main {
  display: grid;
}
.pdp__info {
  padding: var(--space-6) var(--space-4) 0;
}
@media (min-width: 1024px) {
  .pdp__main {
    grid-template-columns: 1fr 1fr;
    max-width: 1200px;
    margin: 0 auto;
    padding-top: var(--space-6);
  }
  /* Galeri iki sütunu kaplar; bilgi alanı aynı ızgara hücresinin sağ yarısına, üstten başlayarak yerleşir */
  .pdp .pdp__gallery {
    grid-area: 1 / 1 / 2 / 3;
  }
  .pdp__info {
    grid-area: 1 / 2 / 2 / 3;
    align-self: start;
    /* galeri position:relative olduğu için üstte boyanıyordu; bilgi alanı tıklanabilir kalsın */
    position: relative;
    z-index: 1;
    padding: 72px 0 0 96px;
  }
}
</style>
