<script setup lang="ts">
// Varsayılan şablon: başlık, içerik, alt bilgi ve çekmeceler.
</script>

<template>
  <div class="layout-default">
    <OrganismHeader />
    <main class="layout-default__main">
      <slot />
    </main>
    <OrganismFooter />
    <!-- Çekmeceler: durumları stores/ui.ts yönetir -->
    <OrganismMenuDrawer />
    <OrganismMiniCart />
    <OrganismQuickAddModal />
  </div>
</template>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.layout-default__main {
  flex: 1;
}
</style>
