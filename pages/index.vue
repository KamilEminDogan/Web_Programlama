<script setup lang="ts">
import type { ApiResponse, Banner, HomeBlock } from '~/types'

// SSR · Ana sayfa. Alt alta tam genişlik görseller ve ikili satırlar (header bunların üstünde şeffaf).
const { $api } = useNuxtApp()
const media = useMediaUrl()

const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [hero, grid] = await Promise.all([
    $api<ApiResponse<Banner[]>>('/api/banners', { query: { placement: 'home-hero' } }),
    $api<ApiResponse<Banner[]>>('/api/banners', { query: { placement: 'home-grid' } }),
  ])
  return { hero: hero.data, grid: grid.data }
})

/** Sıra: büyük görsel, ikili satır, büyük görsel, ikili satır… */
const blocks = computed<HomeBlock[]>(() => {
  const hero = data.value?.hero ?? []
  const grid = data.value?.grid ?? []
  return hero.flatMap((banner, i) => {
    const pair = grid.slice(i * 2, i * 2 + 2)
    const full: HomeBlock = { kind: 'full', banner }
    return pair.length ? [full, { kind: 'pair', banners: pair } satisfies HomeBlock] : [full]
  })
})

usePageSeo('Kadın, Erkek ve Çocuk Giyim', 'Yeni sezon elbise, kaban, jean, gömlek ve çocuk giyim.', {
  image: () => media(data.value?.hero[0]?.image),
})
</script>

<template>
  <div>
    <div v-if="status === 'pending'" class="home__loading"><AtomSkeleton aspect="16 / 9" /></div>

    <div v-else-if="error || !data" class="home__loading">
      <MoleculeEmptyState icon="info" title="İçerik yüklenemedi" text="Bağlantınızı kontrol edip tekrar deneyin.">
        <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
      </MoleculeEmptyState>
    </div>

    <template v-else>
      <h1 class="visually-hidden">Kadın, erkek ve çocuk giyim</h1>
      <template v-for="(b, bi) in blocks" :key="bi">
        <NuxtLink v-if="b.kind === 'full'" :to="b.banner.link" class="banner banner--full" :class="{ 'banner--first': bi === 0 }">
          <picture>
            <source v-if="b.banner.mobileImage" media="(max-width: 767px)" :srcset="media(b.banner.mobileImage)" />
            <img :src="media(b.banner.image)" :alt="b.banner.title" :loading="bi === 0 ? 'eager' : 'lazy'" :fetchpriority="bi === 0 ? 'high' : undefined" />
          </picture>
          <strong class="banner__title">{{ b.banner.title }}</strong>
        </NuxtLink>

        <div v-else class="pair" :class="{ 'pair--tall': bi === 1 }">
          <NuxtLink v-for="(p, pi) in b.banners" :key="p.id" :to="p.link" class="banner banner--half" :aria-label="p.title">
            <img :src="media(p.image)" :alt="p.title" loading="lazy" />
            <strong v-if="pi === 0" class="banner__title">{{ p.title }}</strong>
          </NuxtLink>
        </div>
      </template>

      <div data-banners-end />
    </template>
  </div>
</template>

<style scoped>
.home__loading {
  padding-top: 68px;
}
.banner {
  position: relative;
  display: block;
  overflow: hidden;
  background: var(--color-bg-soft);
  color: #fff;
}
.banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.banner--full {
  aspect-ratio: 390 / 610;
}
.pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.banner--half {
  aspect-ratio: 195 / 280;
}
.banner--half img {
  object-position: center 20%;
}
/* Yazı her fotoğrafta okunsun */
.banner::after {
  content: '';
  position: absolute;
  inset: 55% 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.35));
  pointer-events: none;
}
.banner__title {
  position: absolute;
  z-index: 1;
  left: 4.8%;
  bottom: 13%;
  font-size: clamp(18px, 2.1vw, 34px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.06em;
}
.banner--first::after {
  inset: 0;
  background: rgba(0, 0, 0, 0.12);
}
.banner--first .banner__title {
  left: 50%;
  bottom: 10%;
  width: 6em;
  transform: translateX(-50%);
  font-size: clamp(40px, 4.4vw, 80px);
  font-weight: 900;
  font-style: italic;
  line-height: 0.86;
  letter-spacing: -0.045em;
  text-align: center;
}
@media (min-width: 768px) {
  .banner--first {
    aspect-ratio: 1430 / 867;
  }
  .banner--first .banner__title {
    bottom: auto;
    top: 44%;
  }
  .banner--full:not(.banner--first) {
    aspect-ratio: 1430 / 628;
  }
  .banner--half {
    aspect-ratio: 715 / 628;
  }
  .pair--tall .banner--half {
    aspect-ratio: 715 / 868;
  }
}
</style>
