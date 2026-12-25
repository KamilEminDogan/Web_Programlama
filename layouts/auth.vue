<script setup lang="ts">
// Üyelik şablonu: solda büyük fotoğraf, sağda GİRİŞ YAP / ÜYE OL sekmeli form.
const media = useMediaUrl()
const route = useRoute()
const tabs = [
  { label: 'Giriş yap', path: '/giris' },
  { label: 'Üye ol', path: '/uye-ol' },
]
</script>

<template>
  <div>
    <OrganismHeader />
    <div class="auth">
      <div class="auth__photo">
        <img :src="media('/images/banners/ban-3.webp')" alt="" />
        <p><strong>Aramıza hoş geldiniz</strong>Favorileriniz ve sepetiniz her cihazda sizinle</p>
      </div>
      <main class="auth__main">
        <nav class="auth__tabs" aria-label="Üyelik">
          <NuxtLink v-for="t in tabs" :key="t.path" :to="{ path: t.path, query: route.query }" class="auth__tab" active-class="auth__tab--active">{{ t.label }}</NuxtLink>
        </nav>
        <slot />
      </main>
    </div>
    <OrganismFooter />
    <OrganismMenuDrawer />
    <OrganismMiniCart />
  </div>
</template>

<style scoped>
.auth {
  display: grid;
}
.auth__photo {
  display: none;
}
.auth__main {
  padding: 24px 16px 48px;
}
.auth__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 32px;
  border-bottom: 1px solid var(--color-border);
}
.auth__tab {
  margin-bottom: -1px;
  padding: 8px 0;
  border-bottom: 1px solid transparent;
  font-size: 14px;
  text-align: center;
}
.auth__tab--active {
  border-color: var(--color-text);
  font-weight: 600;
}
.auth__main :deep(.input) {
  padding-left: 0;
  border-width: 0 0 1px;
}
@media (min-width: 1024px) {
  .auth {
    grid-template-columns: 2fr 1fr;
    min-height: calc(100vh - var(--header-h));
  }
  .auth__photo {
    position: relative;
    display: block;
    color: #fff;
  }
  .auth__photo img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.7);
  }
  .auth__photo p {
    position: relative;
    display: grid;
    gap: 16px;
    margin: 0;
    padding: 70px 16px;
    font-size: 24px;
  }
  .auth__photo strong {
    font-size: 54px;
    font-weight: 300;
    line-height: 1;
  }
  .auth__main {
    padding: 24px 40px;
  }
}
</style>
