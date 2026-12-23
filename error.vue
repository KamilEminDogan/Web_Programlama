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
      <button class="error__btn" type="button" @click="goHome">Alışverişe devam et</button>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  padding: var(--space-12) var(--space-4);
  text-align: center;
}
.error__code {
  font-size: 64px;
  font-weight: 700;
  margin: 0;
}
.error__text {
  color: var(--color-text-muted);
}
.error__btn {
  margin-top: var(--space-6);
  padding: var(--space-3) var(--space-8);
  border: 0;
  background: var(--color-primary);
  color: var(--color-on-primary);
}
</style>
