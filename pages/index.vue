<script setup lang="ts">
import type { ApiResponse, Banner, ProductListResponse, ProductSummary } from '~/types'

// SSR · Ana sayfa. Hedef sitedeki gibi alt alta dizilmiş tam genişlik kampanya görselleri
// (header bunların üstünde şeffaf), ardından "Yeni ne var bu hafta?" ve yeni ürünler.
const { $api } = useNuxtApp()
const media = useMediaUrl()

const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [hero, grid, drop, latest] = await Promise.all([
    $api<ApiResponse<Banner[]>>('/api/banners', { query: { placement: 'home-hero' } }),
    $api<ApiResponse<Banner[]>>('/api/banners', { query: { placement: 'home-grid' } }),
    $api<ApiResponse<Banner[]>>('/api/banners', { query: { placement: 'home-drop' } }),
    $api<ProductListResponse<ProductSummary>>('/api/products', { query: { sort: 'newest', limit: 8 } }),
  ])
  return { hero: hero.data, grid: grid.data, drop: drop.data[0] ?? null, latest: latest.data }
})

/** Sıra: büyük görsel, ikili satır, büyük görsel, ikili satır… */
type Block = { kind: 'full'; banner: Banner } | { kind: 'pair'; banners: Banner[] }
const blocks = computed<Block[]>(() => {
  const hero = data.value?.hero ?? []
  const grid = data.value?.grid ?? []
  const out: Block[] = []
  const rounds = Math.max(hero.length, Math.ceil(grid.length / 2))
  for (let i = 0; i < rounds; i++) {
    const h = hero[i]
    if (h) out.push({ kind: 'full', banner: h })
    const pair = grid.slice(i * 2, i * 2 + 2)
    if (pair.length) out.push({ kind: 'pair', banners: pair })
  }
  return out
})

useSeoMeta({
  title: 'Kadın, Erkek, Çocuk Giyim',
  description: 'Yeni sezon kadın, erkek ve çocuk giyim ürünleri. Eğitim amaçlı e-ticaret ön yüz klonu.',
  ogTitle: `${useAppConfig().brand.name} – Online Alışveriş`,
  ogDescription: 'Yeni sezon kadın, erkek ve çocuk giyim ürünleri.',
})
</script>

<template>
  <div class="home">
    <!-- Yükleniyor -->
    <div v-if="status === 'pending'" class="home__loading">
      <AtomSkeleton aspect="16 / 7" />
      <AtomSkeleton aspect="16 / 7" />
    </div>

    <!-- Hata -->
    <div v-else-if="error || !data" class="home__error">
      <MoleculeEmptyState icon="info" title="İçerik yüklenemedi" text="Katalog API'sine ulaşılamıyor. (npm run api çalışıyor mu?)">
        <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
      </MoleculeEmptyState>
    </div>

    <template v-else>
      <template v-for="(b, bi) in blocks" :key="bi">
        <!-- Tam genişlik görsel -->
        <NuxtLink v-if="b.kind === 'full'" :to="b.banner.link" class="banner banner--full">
          <picture>
            <source v-if="b.banner.mobileImage" media="(max-width: 767px)" :srcset="media(b.banner.mobileImage)" />
            <img :src="media(b.banner.image)" :alt="b.banner.title" :loading="bi === 0 ? 'eager' : 'lazy'" :fetchpriority="bi === 0 ? 'high' : undefined" />
          </picture>
          <span class="banner__text">
            <strong class="banner__title">{{ b.banner.title }}</strong>
            <span v-if="b.banner.subtitle" class="banner__sub">{{ b.banner.subtitle }}</span>
          </span>
        </NuxtLink>

        <!-- İkili satır -->
        <div v-else class="banner-pair">
          <NuxtLink v-for="p in b.banners" :key="p.id" :to="p.link" class="banner banner--half">
            <img :src="media(p.mobileImage ?? p.image)" :alt="p.title" loading="lazy" />
            <span class="banner__text banner__text--bottom">
              <strong class="banner__title banner__title--sm">{{ p.title }}</strong>
            </span>
          </NuxtLink>
        </div>
      </template>

      <!-- Yeni ne var bu hafta? -->
      <section class="drop">
        <NuxtLink :to="data.drop?.link ?? '/kampanyalar/yeni-sezon'" class="drop__head">
          <h2 class="drop__title">{{ data.drop?.title ?? 'Yeni ne var bu hafta?' }}</h2>
          <span class="drop__sub">Aşağı kaydırın</span>
          <span class="drop__line" aria-hidden="true" />
        </NuxtLink>
        <div class="content">
          <OrganismProductGrid :products="data.latest" />
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home__loading {
  display: grid;
  gap: 2px;
  padding-top: var(--header-h);
}
.home__error {
  padding-top: calc(var(--header-h) + var(--space-8));
}
.banner {
  position: relative;
  display: block;
  overflow: hidden;
  color: #fff;
  background: var(--color-bg-soft);
}
.banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.banner--full {
  aspect-ratio: 3 / 4;
}
.banner--half {
  aspect-ratio: 3 / 4;
}
.banner-pair {
  display: grid;
}
.banner__text {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: var(--space-2);
  padding: var(--space-6);
  text-align: center;
  text-transform: uppercase;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.25);
}
.banner__text--bottom {
  place-content: end center;
  padding-bottom: var(--space-8);
}
.banner__title {
  font-size: clamp(30px, 5vw, 64px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.01em;
}
.banner__title--sm {
  font-size: clamp(20px, 2.4vw, 32px);
}
.banner__sub {
  font-size: var(--fs-sm);
  font-weight: var(--fw-regular);
  letter-spacing: 0.1em;
}
.drop {
  padding: var(--space-12) 0 var(--space-8);
}
.drop__head {
  display: grid;
  justify-items: center;
  gap: var(--space-1);
  margin-bottom: var(--space-8);
  text-transform: uppercase;
}
.drop__title {
  margin: 0;
  font-size: var(--fs-xl);
  font-weight: var(--fw-light);
}
.drop__sub {
  font-size: var(--fs-xs);
  font-weight: var(--fw-regular);
}
.drop__line {
  width: 1px;
  height: 56px;
  margin-top: var(--space-4);
  background: var(--color-text);
}
@media (min-width: 768px) {
  .banner--full {
    aspect-ratio: 16 / 7;
  }
  .banner-pair {
    grid-template-columns: 1fr 1fr;
  }
  .banner--half {
    aspect-ratio: 8 / 7;
  }
}
</style>
