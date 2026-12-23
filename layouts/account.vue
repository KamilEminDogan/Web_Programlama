<!-- Hesap şablonu: header/footer + solda (mobilde üstte) hesap menüsü. -->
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
@media (min-width: 1024px) {
  .layout-account__body {
    grid-template-columns: 240px 1fr;
  }
}
</style>
