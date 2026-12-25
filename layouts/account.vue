<script setup lang="ts">
// Hesap şablonu: header/footer + solda (mobilde üstte) hesap menüsü.
</script>

<template>
  <div class="layout-account">
    <OrganismHeader />
    <div class="container layout-account__body">
      <aside class="layout-account__side">
        <OrganismAccountNav />
      </aside>
      <main class="layout-account__main">
        <slot />
      </main>
    </div>
    <OrganismFooter />
    <OrganismMenuDrawer />
    <OrganismMiniCart />
    <OrganismQuickAddModal />
  </div>
</template>

<style scoped>
.layout-account__body {
  display: grid;
  gap: var(--space-6);
  padding-top: var(--space-6);
}
/* ızgara hücresi menü satırı kadar genişlemesin */
.layout-account__side,
.layout-account__main {
  min-width: 0;
}
@media (min-width: 1024px) {
  .layout-account__body {
    grid-template-columns: 240px 1fr;
  }
}
</style>
