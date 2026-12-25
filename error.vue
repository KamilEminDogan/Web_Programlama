<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: () => (is404.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu'),
  robots: 'noindex',
})

function goHome(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout name="default">
    <section class="error container">
      <p class="error__code">{{ error.statusCode }}</p>
      <h1 v-if="is404">Aradığınız sayfa bulunamadı</h1>
      <h1 v-else>Bir şeyler ters gitti</h1>
      <p class="error__text">
        {{ is404 ? 'Sayfa kaldırılmış ya da adresi değişmiş olabilir.' : 'Lütfen biraz sonra tekrar deneyin.' }}
      </p>
      <AtomButton @click="goHome">Alışverişe devam et</AtomButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  padding: var(--space-12) var(--space-4);
  text-align: center;
}
.error__code {
  color: var(--color-accent);
  font-family: var(--font-display);
  font-size: 120px;
  font-weight: 300;
  line-height: 1;
  margin: 0;
}
.error__text {
  color: var(--color-text-muted);
}
</style>
