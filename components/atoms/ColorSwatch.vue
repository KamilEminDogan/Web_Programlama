<script setup lang="ts">
// Renk kutusu. shape="square": ürün detaydaki kare renk seçici (hedef sitedeki gibi),
// shape="circle": kart ve filtrelerdeki küçük renk noktası.
withDefaults(
  defineProps<{
    hex: string
    name: string
    selected?: boolean
    size?: 'xs' | 'sm' | 'md'
    shape?: 'circle' | 'square'
    interactive?: boolean
  }>(),
  { selected: false, size: 'md', shape: 'circle', interactive: true },
)
const emit = defineEmits<{ select: [] }>()
</script>

<template>
  <button
    v-if="interactive"
    type="button"
    class="swatch"
    :class="[`swatch--${size}`, `swatch--${shape}`, { 'swatch--selected': selected }]"
    :title="name"
    :aria-label="name"
    :aria-pressed="selected"
    @click="emit('select')"
  >
    <span class="swatch__fill" :style="{ background: hex }" />
  </button>
  <span v-else class="swatch" :class="[`swatch--${size}`, `swatch--${shape}`]" :title="name">
    <span class="swatch__fill" :style="{ background: hex }" />
  </span>
</template>

<style scoped>
.swatch {
  display: inline-grid;
  place-items: center;
  padding: 2px;
  border: 1px solid transparent;
  background: none;
}
.swatch--circle,
.swatch--circle .swatch__fill {
  border-radius: 50%;
}
.swatch--xs {
  width: 10px;
  height: 10px;
  padding: 0;
}
.swatch--sm {
  width: 14px;
  height: 14px;
  padding: 0;
}
.swatch--md {
  width: 22px;
  height: 22px;
}
.swatch--selected {
  border-color: var(--color-primary);
}
.swatch__fill {
  width: 100%;
  height: 100%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
}
</style>
