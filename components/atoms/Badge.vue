<script setup lang="ts">
// Ürün kartı ve sayaçlar için küçük etiket.
withDefaults(defineProps<{ variant?: 'sale' | 'new' | 'dark' | 'light' | 'count' }>(), { variant: 'dark' })
</script>

<template>
  <span class="badge" :class="`badge--${variant}`"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 6px;
  font-size: var(--fs-xs);
  font-weight: var(--fw-regular);
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}
.badge--sale {
  background: var(--color-sale);
  color: #fff;
}
.badge--new {
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid var(--color-text);
}
.badge--dark {
  background: var(--color-primary);
  color: var(--color-on-primary);
}
.badge--light {
  background: var(--color-bg-soft);
  color: var(--color-text);
}
.badge--count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--color-primary);
  color: var(--color-on-primary);
}
</style>
