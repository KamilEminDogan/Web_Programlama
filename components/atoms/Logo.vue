<script setup lang="ts">
// Projenin yazı logosu. Yazı app.config.ts > brand.logoText'ten gelir (DeFacto logosu kullanılmaz).
withDefaults(defineProps<{ inverted?: boolean; size?: 'md' | 'lg' }>(), { inverted: false, size: 'md' })
const { brand } = useAppConfig()
</script>

<template>
  <NuxtLink to="/" class="logo" :class="[`logo--${size}`, { 'logo--inverted': inverted }]" :aria-label="`${brand.name} ana sayfa`">{{ brand.logoText }}</NuxtLink>
</template>

<style scoped>
.logo {
  color: var(--color-text);
  font-size: 38px;
  font-weight: 300;
  line-height: 30px;
  letter-spacing: 0.01em;
  text-transform: none;
}
.logo--lg {
  font-size: 52px;
  line-height: 40px;
}
.logo--inverted {
  color: var(--color-on-primary);
}
</style>
