<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol>
      <li><NuxtLink to="/">Ana Sayfa</NuxtLink></li>
      <li v-for="(item, i) in items" :key="item.label + i">
        <AtomIcon name="chevron-right" :size="12" />
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  list-style: none;
  margin: 0;
  padding: var(--space-3) 0;
  font-size: var(--fs-xs);
  color: var(--color-text-muted);
}
.breadcrumb li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}
.breadcrumb [aria-current] {
  color: var(--color-text);
}
</style>
