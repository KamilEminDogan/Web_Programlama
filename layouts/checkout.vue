<script setup lang="ts">
// Ödeme şablonu: menüsüz üst bar + adım göstergesi; kullanıcıyı akıştan koparmaz.
</script>

<template>
  <div class="layout-checkout">
    <header class="layout-checkout__top">
      <div class="container layout-checkout__bar">
        <AtomLogo />
        <span class="layout-checkout__secure">Güvenli Ödeme</span>
      </div>
      <OrganismCheckoutSteps />
    </header>
    <main class="container layout-checkout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout-checkout__top {
  border-bottom: 1px solid var(--color-border);
}
.layout-checkout__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-h);
}
.layout-checkout__secure {
  font-size: var(--fs-sm);
  color: var(--color-text-muted);
}
.layout-checkout__main {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}
</style>
