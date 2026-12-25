<script setup lang="ts">
// Bilgi şablonu: solda bilgi sayfaları menüsü, sağda dar okuma sütunu. Statik (SSG) sayfalar kullanır.
const links = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Sıkça sorulan sorular', to: '/sss' },
  { label: 'İşlem rehberi', to: '/islem-rehberi' },
  { label: 'Kargo ve teslimat', to: '/kargo-ve-teslimat' },
  { label: 'İade ve değişim', to: '/iade-ve-degisim' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'Gizlilik ve KVKK', to: '/gizlilik-politikasi' },
  { label: 'Kullanım koşulları', to: '/kullanim-kosullari' },
]
</script>

<template>
  <div>
    <OrganismHeader />
    <div class="container info">
      <nav class="info__nav" aria-label="Bilgi sayfaları">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" active-class="info__link--active" class="info__link">{{ l.label }}</NuxtLink>
      </nav>
      <main class="info__main text-normal"><slot /></main>
    </div>
    <OrganismFooter />
    <OrganismMenuDrawer />
    <OrganismMiniCart />
  </div>
</template>

<style scoped>
.info {
  display: grid;
  gap: var(--space-6);
  padding-top: var(--space-8);
}
.info > * {
  min-width: 0;
}
.info__nav {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
}
.info__link {
  flex-shrink: 0;
  padding: var(--space-2) 0;
  margin-right: var(--space-4);
  font-size: var(--fs-sm);
}
.info__link:hover {
  text-decoration: underline;
}
.info__link--active {
  font-weight: 600;
}
.info__main {
  max-width: 68ch;
  line-height: 1.7;
}
.info__main :deep(h1) {
  text-transform: uppercase;
  margin-top: 0;
}
.info__main :deep(h2) {
  margin: var(--space-8) 0 var(--space-2);
  font-size: var(--fs-xl);
}
@media (min-width: 1024px) {
  .info {
    grid-template-columns: 240px 1fr;
    gap: var(--space-12);
  }
  .info__nav {
    flex-direction: column;
  }
}
</style>
