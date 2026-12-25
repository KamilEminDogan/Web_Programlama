<script setup lang="ts">
// Tek adresin okunur metni.
import type { Address } from '~/types'

defineProps<{ address: Address }>()
</script>

<template>
  <address class="address">
    <strong>{{ address.title }}</strong>
    <span>{{ address.firstName }} {{ address.lastName }}, {{ address.phone }}</span>
    <span>{{ address.neighborhood }}, {{ address.line }}</span>
    <span>{{ address.district }} / {{ address.city }}</span>
  </address>
</template>

<style scoped>
.address {
  display: grid;
  gap: 2px;
  font-style: normal;
  font-size: var(--fs-sm);
  overflow-wrap: anywhere;
}
.address strong {
  font-size: var(--fs-md);
}
</style>
