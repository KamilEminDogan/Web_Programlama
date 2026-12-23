<script setup lang="ts">
// Tek sorumlu düğme. `to` verilirse NuxtLink olarak render edilir.
// Yükleniyor durumu CSS ile çizilir (atom başka bileşen içe aktarmaz).
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'link'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    to?: string
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', to: undefined, block: false, loading: false, disabled: false },
)

const classes = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--block': props.block, 'btn--loading': props.loading },
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading || undefined">
    <span class="btn__content"><slot /></span>
  </button>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-weight: var(--fw-regular);
  letter-spacing: 0.02em; /* hedef: 14px, 400, büyük harf */
  text-transform: uppercase;
  white-space: nowrap;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.btn--sm {
  height: 32px;
  padding: 0 var(--space-3);
  font-size: var(--fs-xs);
}
.btn--md {
  height: 44px;
  padding: 0 var(--space-6);
  font-size: var(--fs-sm);
}
.btn--lg {
  height: 52px;
  padding: 0 var(--space-8);
  font-size: var(--fs-md);
}
.btn--block {
  display: flex;
  width: 100%;
}
.btn--primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
}
.btn--primary:hover:not(:disabled) {
  background: #333;
}
.btn--secondary {
  background: var(--color-bg);
  border-color: var(--color-primary);
  color: var(--color-text);
}
.btn--secondary:hover:not(:disabled) {
  background: var(--color-bg-soft);
}
.btn--ghost {
  background: transparent;
  color: var(--color-text);
}
.btn--link {
  height: auto;
  padding: 0;
  background: none;
  text-transform: none;
  font-weight: 400;
  text-decoration: underline;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.btn--loading .btn__content {
  visibility: hidden;
}
.btn--loading::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: btn-spin 0.7s linear infinite;
}
.btn__content {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
@keyframes btn-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
