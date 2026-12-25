<script setup lang="ts">
// Site başlığı.
//   sol: menü düğmesi · (ana sayfada) KADIN ERKEK ÇOCUK · logo
//   sağ: çerçeveli arama · GİRİŞ · FAVORİLERİM · SEPETİM (n)
// Ana sayfada görsellerin üstünde şeffaf ve 68px; diğer sayfalarda beyaz ve 100px.
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const route = useRoute()

const isHome = computed(() => route.path === '/')
const pastBanners = ref(false)
const transparent = computed(() => isHome.value && !pastBanners.value)

const genders = [
  { label: 'Kadın', to: '/kategori/kadin' },
  { label: 'Erkek', to: '/kategori/erkek' },
  { label: 'Çocuk', to: '/kategori/cocuk' },
]

/** Görseller bitince başlık beyaz zemine döner (footer üstünde okunsun). */
function onScroll(): void {
  const end = document.querySelector('[data-banners-end]')
  pastBanners.value = end ? end.getBoundingClientRect().top < 68 : false
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'header--home': isHome, 'header--transparent': transparent }">
    <div class="header__bar">
      <div class="header__left">
        <AtomMenuToggle :open="false" @click="ui.openDrawer('menu')" />
        <nav v-if="isHome" class="header__genders header__genders--inline" aria-label="Ana kategoriler">
          <NuxtLink v-for="g in genders" :key="g.to" :to="g.to">{{ g.label }}</NuxtLink>
        </nav>
        <AtomLogo class="header__logo" :inverted="transparent" />
      </div>

      <div class="header__right">
        <button type="button" class="header__search" @click="ui.openDrawer('search')">
          <AtomIcon name="search" :size="16" /> Ne aramak istersin?
        </button>

        <ClientOnly>
          <NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'" class="header__link" :aria-label="auth.isLoggedIn ? 'Hesabım' : 'Giriş'">
            <AtomIcon name="user" :size="22" class="header__icon" /><span>{{ auth.isLoggedIn ? 'Hesabım' : 'Giriş' }}</span>
          </NuxtLink>
          <template #fallback>
            <NuxtLink to="/giris" class="header__link" aria-label="Giriş"><AtomIcon name="user" :size="22" class="header__icon" /><span>Giriş</span></NuxtLink>
          </template>
        </ClientOnly>
        <button type="button" class="header__link header__link--mobile" aria-label="Ara" @click="ui.openDrawer('search')">
          <AtomIcon name="search" :size="22" />
        </button>
        <NuxtLink to="/favorilerim" class="header__link header__link--desktop"><span>Favorilerim</span></NuxtLink>
        <button type="button" class="header__link" aria-label="Sepetim" @click="ui.openDrawer('mini-cart')">
          <AtomIcon name="bag" :size="22" class="header__icon" />
          <!-- Sepet localStorage'dan gelir: sunucu/istemci farkı olmasın diye sayı yalnızca istemcide -->
          <span>Sepetim</span>&nbsp;<b class="header__count">(<ClientOnly fallback="0">{{ cart.totals.itemCount }}</ClientOnly>)</b>
        </button>
      </div>
    </div>

    <!-- Mobil: ana sayfada logonun altında ortalı ana kategoriler -->
    <nav v-if="isHome" class="header__genders header__genders--row" aria-label="Ana kategoriler">
      <NuxtLink v-for="g in genders" :key="g.to" :to="g.to">{{ g.label }}</NuxtLink>
    </nav>
  </header>
  <OrganismSearchBox />
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: var(--color-bg);
  color: var(--color-text);
  transition: background-color 0.3s, color 0.3s;
}
.header--home {
  position: fixed;
  left: 0;
  right: 0;
}
.header--transparent {
  background: linear-gradient(rgba(0, 0, 0, 0.35), transparent);
  color: #fff;
}
.header__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: 56px;
  padding: 0 var(--space-4);
}
.header__left,
.header__right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.header .header__logo {
  font-size: 30px;
}
.header--home .header__logo {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.header__genders {
  display: flex;
  gap: 15px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.5px;
}
.header__genders a,
.header__link span {
  text-underline-offset: 4px;
}
.header__genders a:hover,
.header__link:hover span {
  text-decoration: underline;
}
.header__genders--inline {
  display: none;
}
.header__genders--row {
  justify-content: center;
  padding-bottom: var(--space-3);
}
.header__search,
.header__link--desktop,
.header__link > span {
  display: none;
}
.header__link {
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  font-weight: 300;
  line-height: 18px;
  white-space: nowrap;
}
.header__link:not(.header__link--desktop) {
  display: inline-flex;
}
.header__count {
  font-weight: 300;
}

@media (min-width: 1024px) {
  .header__bar {
    height: var(--header-h);
    padding: 0 40px;
  }
  .header--home .header__bar {
    height: 68px;
  }
  .header__left,
  .header__right {
    gap: 24px;
  }
  .header .header__logo {
    position: static;
    transform: none;
    font-size: 38px;
  }
  .header__genders--inline {
    display: flex;
  }
  .header__genders--row,
  .header .header__link--mobile,
  .header .header__icon {
    display: none;
  }
  .header__search {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 200px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid currentColor;
    background: none;
    color: inherit;
    font-size: 12px;
    font-weight: 400;
    white-space: nowrap;
  }
  .header__link--desktop,
  .header__link > span {
    display: inline;
  }
}
</style>
