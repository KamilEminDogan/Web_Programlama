<script setup lang="ts">
// Tutar dökümü: ara toplam, indirim, kargo, genel toplam. Sepet, ödeme ve sipariş ekranlarında kullanılır.
import type { CartTotals } from '~/types'

defineProps<{ totals: CartTotals }>()
</script>

<template>
  <dl class="totals">
    <div><dt>Ara toplam</dt><dd>{{ formatPrice(totals.subtotal) }}</dd></div>
    <div v-if="totals.discount > 0" class="totals__discount"><dt>İndirim</dt><dd>-{{ formatPrice(totals.discount) }}</dd></div>
    <div><dt>Kargo</dt><dd>{{ totals.shipping ? formatPrice(totals.shipping) : 'Ücretsiz' }}</dd></div>
    <div class="totals__grand"><dt>Toplam</dt><dd>{{ formatPrice(totals.total) }}</dd></div>
  </dl>
</template>

<style scoped>
.totals {
  display: grid;
  gap: var(--space-2);
  margin: 0;
}
.totals div {
  display: flex;
  justify-content: space-between;
}
.totals dd {
  margin: 0;
}
.totals__discount {
  color: var(--color-sale);
}
.totals__grand {
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: var(--fs-lg);
  font-weight: 700;
}
</style>
