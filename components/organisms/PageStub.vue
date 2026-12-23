<script setup lang="ts">
// Geçici: iskelet aşamasında henüz yapılmamış sayfaların yer tutucusu. Sayfalar doldukça kaldırılacak.
defineProps<{ title: string; render: 'SSR' | 'SSG' | 'CSR'; note?: string }>()
</script>

<template>
  <section class="stub container">
    <h1>{{ title }}</h1>
    <p class="stub__meta">Render modu: {{ render }}</p>
    <p v-if="note" class="stub__note">{{ note }}</p>
    <slot />
  </section>
</template>

<style scoped>
.stub {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}
.stub__meta {
  display: inline-block;
  padding: var(--space-1) var(--space-2);
  background: var(--color-bg-soft);
  font-size: var(--fs-xs);
}
.stub__note {
  color: var(--color-text-muted);
}
</style>
