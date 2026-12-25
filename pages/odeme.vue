<script setup lang="ts">
// CSR · İç içe rota ebeveyni: /odeme/adres -> /odeme/kargo -> /odeme/odeme-bilgileri
// layout ve middleware alt rotalara da uygulanır.
definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty'],
})
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })
</script>

<template>
  <div class="checkout">
    <div class="checkout__step">
      <NuxtPage />
    </div>
    <aside class="checkout__summary">
      <OrganismCheckoutSummary />
    </aside>
  </div>
</template>

<style scoped>
.checkout {
  display: grid;
  align-items: start;
  gap: var(--space-8);
}
@media (min-width: 1024px) {
  .checkout {
    grid-template-columns: 1fr 400px;
  }
}
</style>
