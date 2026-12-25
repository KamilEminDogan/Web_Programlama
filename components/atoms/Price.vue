<script setup lang="ts">
// Tek bir fiyatı biçimlendirir. "old" üstü çizili eski fiyattır.
withDefaults(defineProps<{ value: number; variant?: 'current' | 'old' | 'sale'; size?: 'sm' | 'md' | 'lg' }>(), {
  variant: 'current',
  size: 'md',
})
</script>

<template>
  <del v-if="variant === 'old'" class="price price--old" :class="`price--${size}`">{{ formatPrice(value) }}</del>
  <span v-else class="price" :class="[`price--${variant}`, `price--${size}`]">{{ formatPrice(value) }}</span>
</template>

<style scoped>
.price {
  font-weight: 500;
  white-space: nowrap;
}
.price--sm {
  font-size: var(--fs-sm);
}
.price--md {
  font-size: var(--fs-md);
}
.price--lg {
  font-size: var(--fs-xl);
}
.price--old {
  font-weight: var(--fw-light);
  color: var(--color-text-muted);
}
.price--sale {
  padding: 1px 3px;
  background: var(--color-primary);
  color: var(--color-on-primary);
}
</style>
