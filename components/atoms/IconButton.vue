<script setup lang="ts">
// Yalnızca ikon içeren düğme (kapat, menü, favori vb.). Erişilebilirlik için label zorunludur.
// İkon slot ile verilir; böylece atom başka bileşen içe aktarmaz.
withDefaults(defineProps<{ label: string; size?: 'sm' | 'md' | 'lg'; variant?: 'plain' | 'circle' }>(), {
  size: 'md',
  variant: 'plain',
})
</script>

<template>
  <button type="button" class="icon-btn" :class="[`icon-btn--${size}`, `icon-btn--${variant}`]" :aria-label="label" :title="label">
    <slot />
  </button>
</template>

<style scoped>
.icon-btn {
  position: relative;
  display: inline-grid;
  place-items: center;
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
}
.icon-btn--sm {
  width: 28px;
  height: 28px;
}
.icon-btn--md {
  width: 40px;
  height: 40px;
}
.icon-btn--lg {
  width: 48px;
  height: 48px;
}
.icon-btn--circle {
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
}
.icon-btn:focus-visible {
  outline: 2px solid var(--color-primary);
}
</style>
