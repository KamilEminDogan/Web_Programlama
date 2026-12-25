<script setup lang="ts">
// Menü paneli. Masaüstü: solda KADIN · ERKEK · ÇOCUK · İNDİRİM, sağda resimli şerit ve kategori listesi.
// Mobil: sekmeler üstte yan yana, altında aynı içerik.
import { useAuthStore } from '~/stores/auth'
import { useCatalogStore } from '~/stores/catalog'
import { useUiStore } from '~/stores/ui'
import type { CategoryNode, MenuItem } from '~/types'

const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()
const route = useRoute()
const media = useMediaUrl()

const isOpen = computed(() => ui.activeDrawer === 'menu')
const activeTab = ref(0)
const expanded = ref('')
const failed = ref(false)

const current = computed<MenuItem | undefined>(() => catalog.menu[activeTab.value])

function findNode(nodes: CategoryNode[], slug: string): CategoryNode | undefined {
  for (const n of nodes) {
    const found = n.slug === slug ? n : findNode(n.children, slug)
    if (found) return found
  }
  return undefined
}
/** Resimli şerit: seçili sekmenin alt kategorileri ve görselleri. */
const slides = computed(() =>
  (current.value?.children ?? []).flatMap((c) => {
    const image = findNode(catalog.categoryTree, c.link.split('/').pop() ?? '')?.image
    return image ? [{ ...c, image }] : []
  }),
)
const featured = [
  { label: 'Yeni gelenler', badge: 'Yeni', to: '/kampanyalar/yeni-sezon' },
  { label: 'Mont | Kaban', badge: 'Kış', to: '/kampanyalar/kis-firsatlari' },
  { label: 'Tişört günleri', badge: 'Seçki', to: '/kampanyalar/tisort-gunleri' },
  { label: 'Tüm kampanyalar', badge: '', to: '/kampanyalar' },
]
const infoLinks = [
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Favorilerim', to: '/favorilerim' },
  { label: 'Mağazalarımız', to: '/magazalar' },
  { label: 'Yardım', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
]

async function load(): Promise<void> {
  failed.value = false
  try {
    await Promise.all([catalog.fetchMenu(), catalog.fetchCategoryTree()])
  } catch {
    failed.value = true
  }
}
function close(): void {
  if (isOpen.value) ui.closeDrawer()
}
function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') close()
}
watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    window.addEventListener('keydown', onKey)
    void load()
  } else window.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
watch(() => route.path, close)
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="menu-fade"><div v-if="isOpen" class="menu-overlay" @click="close" /></Transition>
      <Transition name="menu-slide">
        <aside v-if="isOpen" class="menu" role="dialog" aria-modal="true" aria-label="Menü">
          <header class="menu__head">
            <AtomMenuToggle open class="menu__close" @click="close" />
            <AtomLogo size="lg" />
          </header>

          <MoleculeEmptyState v-if="failed" icon="info" title="Kategoriler yüklenemedi">
            <AtomButton variant="secondary" @click="load">Tekrar Dene</AtomButton>
          </MoleculeEmptyState>
          <div v-else class="menu__body">
            <nav class="menu__tabs" aria-label="Ana kategoriler">
              <template v-for="(t, i) in catalog.menu" :key="t.link">
                <button v-if="t.children?.length" type="button" class="menu__tab" :class="{ 'menu__tab--active': i === activeTab }" :aria-pressed="i === activeTab" @click="activeTab = i">
                  {{ t.label }}
                </button>
                <NuxtLink v-else :to="t.link" class="menu__tab menu__tab--sale">{{ t.label }}</NuxtLink>
              </template>
            </nav>

            <div v-if="current" :key="current.link" class="menu__content">
              <div class="menu__slides">
                <NuxtLink v-for="(s, i) in slides" :key="s.link" :to="s.link" class="menu__slide" :class="{ 'menu__slide--wide': i === 0 }">
                  <img :src="media(s.image)" alt="" />
                  {{ s.label }}
                </NuxtLink>
              </div>

              <ul class="menu__list menu__list--bold">
                <li v-for="f in featured" :key="f.to">
                  <NuxtLink :to="f.to">{{ f.label }}</NuxtLink><sup v-if="f.badge">{{ f.badge }}</sup>
                </li>
              </ul>
              <ul class="menu__list">
                <li class="menu__item--sale"><NuxtLink to="/indirim">İndirim</NuxtLink><sup>%</sup></li>
                <li class="menu__item--all"><NuxtLink :to="current.link">Tümünü gör</NuxtLink></li>
                <li v-for="c in current.children" :key="c.link">
                  <template v-if="c.children?.length">
                    <button type="button" :aria-expanded="expanded === c.link" @click="expanded = expanded === c.link ? '' : c.link">
                      {{ c.label }} <AtomIcon :name="expanded === c.link ? 'minus' : 'plus'" :size="12" />
                    </button>
                    <ul v-if="expanded === c.link" class="menu__list menu__list--sub">
                      <li><NuxtLink :to="c.link">Tümü</NuxtLink></li>
                      <li v-for="g in c.children" :key="g.link"><NuxtLink :to="g.link">{{ g.label }}</NuxtLink></li>
                    </ul>
                  </template>
                  <NuxtLink v-else :to="c.link">{{ c.label }}</NuxtLink>
                </li>
              </ul>
              <ul class="menu__list">
                <li><NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'">{{ auth.isLoggedIn ? 'Hesabım' : 'Giriş yap' }}</NuxtLink></li>
                <li v-for="l in infoLinks" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
              </ul>
            </div>
          </div>
        </aside>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  background: rgba(255, 255, 255, 0.7);
}
.menu {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: calc(var(--z-drawer) + 1);
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 920px;
  background: var(--color-bg);
  font-size: 14px;
  font-weight: 300;
}
.menu__head {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 24px;
  height: 72px;
  padding: 0 16px;
}
.menu__close {
  transform: scale(1.35);
}
.menu__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}
.menu__tabs {
  display: flex;
  gap: 34px;
  padding: 8px 28px 24px;
}
.menu__tab {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  color: #000;
  font-size: 14px;
  font-weight: 300;
  line-height: 24px;
}
.menu__tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s;
}
.menu__tab:hover::after,
.menu__tab--active::after {
  transform: scaleX(1);
}
.menu__tab--active {
  font-weight: 500;
}
.menu__tab--sale {
  color: var(--color-sale);
}
.menu__content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  margin: 16px 16px 24px 24px;
  padding-right: 12px;
  scrollbar-width: thin;
  scrollbar-color: var(--color-text) #ececee;
  animation: menu-content 0.3s;
}
.menu__slides {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.menu__slide {
  flex: 0 0 145px;
  scroll-snap-align: start;
  font-size: 12px;
  line-height: 18px;
}
.menu__slide--wide {
  flex-basis: 85%;
}
.menu__slide img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: center 12%;
}
.menu__list {
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}
.menu__list li {
  line-height: 40px;
}
.menu__list a:hover,
.menu__list button:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.menu__list button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
}
.menu__list sup {
  margin-left: 4px;
  font-size: 10.5px;
  font-weight: 300;
  line-height: 0;
}
.menu__list--bold a,
.menu__item--sale a,
.menu__item--all a {
  font-weight: 700;
}
.menu__item--sale {
  color: var(--color-sale);
}
.menu__list--sub {
  margin: 0 0 8px;
  padding-left: 16px;
}
@media (min-width: 1024px) {
  .menu {
    width: 64%;
  }
  .menu__head {
    height: 100px;
    padding: 0 40px;
    gap: 38px;
  }
  .menu__body {
    flex-direction: row;
    padding: 16px 0 45px 105px;
  }
  .menu__tabs {
    flex: 0 0 271px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    padding: 0;
  }
  .menu__content {
    flex: 0 1 440px;
    margin: 0;
  }
  .menu__slide--wide {
    flex-basis: 364px;
  }
}
@keyframes menu-content {
  from {
    opacity: 0;
  }
}
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.3s;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
.menu-slide-enter-active,
.menu-slide-leave-active {
  transition: transform 0.3s;
}
.menu-slide-enter-from,
.menu-slide-leave-to {
  transform: translateX(-100%);
}
</style>
