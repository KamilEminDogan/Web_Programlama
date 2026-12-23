<script setup lang="ts">
// Hamburger menü paneli (masaüstü ve mobil). Hedef sitedeki gibi:
// üstte KADIN · ERKEK · ÇOCUK · İNDİRİM sekmeleri, altında seçili sekmenin kategorileri,
// en altta hesap ve kurumsal bağlantılar.
import { useAuthStore } from '~/stores/auth'
import { useCatalogStore } from '~/stores/catalog'
import { useUiStore } from '~/stores/ui'
import type { MenuItem } from '~/types'

const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()
const route = useRoute()

const isOpen = computed(() => ui.activeDrawer === 'menu')
const activeTab = ref(0)

const tabs = computed<MenuItem[]>(() => catalog.menu)
const current = computed(() => tabs.value[activeTab.value])

/** Seçili sekmenin içeriği: alt öğesi olanlar başlıklı grup, olmayanlar düz bağlantı. */
const groups = computed(() => {
  const children = current.value?.children ?? []
  const flat = children.filter((c) => !c.children?.length)
  const nested = children.filter((c) => c.children?.length)
  return { flat, nested }
})

watch(isOpen, (open) => {
  if (open) void catalog.fetchMenu()
})
// Yalnızca sayfa yolu değişince ve yalnızca bu panel açıksa kapat (filtre sorgusu değişince değil).
watch(
  () => route.path,
  () => {
    if (isOpen.value) ui.closeDrawer()
  },
)

const infoLinks = [
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Favorilerim', to: '/favorilerim' },
  { label: 'Mağazalarımız', to: '/magazalar' },
  { label: 'Kampanyalar', to: '/kampanyalar' },
  { label: 'Yardım', to: '/sss' },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'İletişim', to: '/iletisim' },
]
</script>

<template>
  <MoleculeDrawer :open="isOpen" side="left" width="420px" title="Menü" @close="ui.closeDrawer()">
    <template #head>
      <AtomLogo />
    </template>

    <div class="menu">
      <div class="menu__tabs" role="tablist">
        <template v-for="(t, i) in tabs" :key="t.link">
          <NuxtLink v-if="!t.children?.length" :to="t.link" class="menu__tab" :class="{ 'menu__tab--sale': t.highlight }">
            {{ t.label }}
          </NuxtLink>
          <button
            v-else
            type="button"
            role="tab"
            class="menu__tab"
            :class="{ 'menu__tab--active': i === activeTab }"
            :aria-selected="i === activeTab"
            @click="activeTab = i"
          >
            {{ t.label }}
          </button>
        </template>
      </div>

      <nav v-if="current" class="menu__list" :aria-label="current.label">
        <NuxtLink :to="current.link" class="menu__link menu__link--all">Tümünü Gör</NuxtLink>
        <NuxtLink v-for="c in groups.flat" :key="c.link" :to="c.link" class="menu__link">{{ c.label }}</NuxtLink>
        <div v-for="g in groups.nested" :key="g.link" class="menu__group">
          <NuxtLink :to="g.link" class="menu__group-title">{{ g.label }}</NuxtLink>
          <NuxtLink v-for="c in g.children" :key="c.link" :to="c.link" class="menu__link">{{ c.label }}</NuxtLink>
        </div>
      </nav>

      <div class="menu__info">
        <NuxtLink :to="auth.isLoggedIn ? '/hesabim' : '/giris'" class="menu__info-link">
          {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş' }}
        </NuxtLink>
        <NuxtLink v-for="l in infoLinks" :key="l.to" :to="l.to" class="menu__info-link">{{ l.label }}</NuxtLink>
      </div>
    </div>
  </MoleculeDrawer>
</template>

<style scoped>
.menu {
  text-transform: uppercase;
  padding-bottom: var(--space-8);
}
.menu__tabs {
  display: flex;
  gap: var(--space-6);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
}
.menu__tab {
  border: 0;
  background: none;
  padding: var(--space-1) 0;
  font-size: var(--fs-md);
  font-weight: var(--fw-light);
  color: var(--color-text);
  border-bottom: 1px solid transparent;
}
.menu__tab--active {
  font-weight: var(--fw-regular);
  border-bottom-color: var(--color-text);
}
.menu__tab--sale {
  color: var(--color-sale);
}
.menu__list {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-6) 0;
}
.menu__link {
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
}
.menu__link:hover,
.menu__info-link:hover {
  text-decoration: underline;
}
.menu__link--all {
  font-weight: var(--fw-regular);
}
.menu__group {
  display: grid;
  gap: var(--space-2);
  padding-top: var(--space-3);
}
.menu__group-title {
  font-size: var(--fs-sm);
  font-weight: var(--fw-regular);
}
.menu__info {
  display: grid;
  gap: var(--space-3);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
}
.menu__info-link {
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
}
</style>
