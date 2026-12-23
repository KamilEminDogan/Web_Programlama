<script setup lang="ts">
// Site başlığı — hedef sitedeki düzen:
//   sol: hamburger · (ana sayfada) KADIN ERKEK ÇOCUK · logo
//   sağ: çerçeveli "NE ARAMAK İSTERSİN?" · GİRİŞ · FAVORİLERİM · SEPETİM (n)
// Ana sayfada fotoğrafın üstünde şeffaf ve beyaz; aşağı kaydırınca beyaz zemine döner.
// Diğer sayfalarda beyaz zeminli ve yapışkan. Kategoriler hamburger menü panelinde (OrganismMenuDrawer).
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const route = useRoute()

const isHome = computed(() => route.path === '/')
const scrolled = ref(false)
const transparent = computed(() => isHome.value && !scrolled.value)
const searchOpen = ref(false)

const genders = [
  { label: 'Kadın', to: '/kategori/kadin' },
  { label: 'Erkek', to: '/kategori/erkek' },
  { label: 'Çocuk', to: '/kategori/cocuk' },
]

function onScroll(): void {
  scrolled.value = window.scrollY > 60
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(
  () => route.path,
  () => (searchOpen.value = false),
)
</script>

<template>
  <header class="header" :class="{ 'header--overlay': isHome, 'header--transparent': transparent }">
    <div class="header__bar">
      <div class="header__left">
        <AtomIconButton label="Menü" class="header__burger" @click="ui.openDrawer('menu')">
          <AtomIcon name="menu" :size="26" />
        </AtomIconButton>
        <nav v-if="isHome" class="header__genders header__genders--inline" aria-label="Ana kategoriler">
          <NuxtLink v-for="g in genders" :key="g.to" :to="g.to">{{ g.label }}</NuxtLink>
        </nav>
        <AtomLogo class="header__logo" :inverted="transparent" />
      </div>

      <div class="header__right">
        <div class="header__search">
          <OrganismSearchBox />
        </div>
        <AtomIconButton label="Ara" class="header__search-toggle" @click="searchOpen = !searchOpen">
          <AtomIcon name="search" :size="20" />
        </AtomIconButton>

        <ClientOnly>
          <NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'" class="header__link header__link--desktop">
            {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş' }}
          </NuxtLink>
          <template #fallback>
            <NuxtLink to="/giris" class="header__link header__link--desktop">Giriş</NuxtLink>
          </template>
        </ClientOnly>
        <NuxtLink to="/favorilerim" class="header__link header__link--desktop">Favorilerim</NuxtLink>

        <button type="button" class="header__link header__cart" @click="ui.openDrawer('mini-cart')">
          <span class="header__cart-text">Sepetim</span>
          <AtomIcon name="bag" :size="20" class="header__cart-icon" />
          <!-- Sepet localStorage'dan gelir: sunucu/istemci farkı olmasın diye sayı yalnızca istemcide -->
          <span class="header__count">(<ClientOnly fallback="0">{{ cart.totals.itemCount }}</ClientOnly>)</span>
        </button>
      </div>
    </div>

    <!-- Mobil: ana sayfada logonun altında ortalı ana kategoriler -->
    <nav v-if="isHome" class="header__genders header__genders--row" aria-label="Ana kategoriler">
      <NuxtLink v-for="g in genders" :key="g.to" :to="g.to">{{ g.label }}</NuxtLink>
    </nav>

    <!-- Mobil: arama satırı -->
    <div v-if="searchOpen" class="header__search-row">
      <OrganismSearchBox />
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: var(--color-bg);
  color: var(--color-text);
  text-transform: uppercase;
  transition: background-color 0.25s, color 0.25s;
}
.header--overlay {
  position: fixed;
  left: 0;
  right: 0;
}
.header--transparent {
  background: transparent;
  color: #fff;
}
.header__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 var(--space-2) 0 var(--space-2);
}
.header__left,
.header__right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.header__left {
  flex: 1;
}
.header__right {
  flex: 1;
  justify-content: flex-end;
}
.header .header__logo {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.header__genders {
  display: flex;
  gap: var(--space-4);
  font-size: var(--fs-sm);
  font-weight: var(--fw-regular);
  letter-spacing: 0.5px;
}
.header__genders--inline {
  display: none;
}
.header__genders--row {
  justify-content: center;
  padding-bottom: var(--space-3);
}
.header__search {
  display: none;
}
.header__link {
  border: 0;
  background: none;
  color: inherit;
  padding: var(--space-1);
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
  text-transform: uppercase;
  white-space: nowrap;
}
.header__link:hover {
  text-decoration: underline;
}
.header__link--desktop,
.header__cart-text {
  display: none;
}
.header__cart {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.header__count {
  font-size: var(--fs-xs);
}
.header__search-row {
  padding: 0 var(--space-4) var(--space-3);
}

@media (min-width: 1024px) {
  .header__bar {
    height: var(--header-h);
    padding: 0 var(--space-8) 0 var(--space-6);
  }
  .header .header__logo {
    position: static;
    transform: none;
    margin-left: var(--space-4);
  }
  .header__left {
    gap: var(--space-4);
  }
  .header__right {
    gap: var(--space-6);
  }
  .header__genders--inline {
    display: flex;
  }
  .header__genders--row,
  .header .header__search-toggle,
  .header__search-row,
  .header__cart-icon {
    display: none;
  }
  .header__search {
    display: block;
    width: 204px;
  }
  .header__link--desktop,
  .header__cart-text {
    display: inline;
  }
}
</style>
