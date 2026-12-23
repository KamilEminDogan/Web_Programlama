<script setup lang="ts">
// Gerçek marka logosu yerine metin tabanlı yer tutucu logo.
// Yazı app.config.ts > brand.logoText'ten gelir.
withDefaults(defineProps<{ inverted?: boolean }>(), { inverted: false })
const { brand } = useAppConfig()
</script>

<template>
  <NuxtLink to="/" class="logo" :class="{ 'logo--inverted': inverted }" aria-label="Ana sayfa">{{ brand.logoText }}</NuxtLink>
</template>

<style scoped>
.logo {
  font-weight: 600;
  font-size: 22px;
  letter-spacing: 0.12em;
  color: var(--color-text);
}
.logo--inverted {
  color: var(--color-on-primary);
}
</style>
