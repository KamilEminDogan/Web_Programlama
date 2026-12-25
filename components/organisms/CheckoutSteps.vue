<script setup lang="ts">
import type { CheckoutStep } from '~/types'

const steps: Array<{ key: CheckoutStep; label: string }> = [
  { key: 'adres', label: 'Adres' },
  { key: 'kargo', label: 'Kargo' },
  { key: 'odeme-bilgileri', label: 'Ödeme' },
]

const route = useRoute()
const currentIndex = computed(() => steps.findIndex((s) => route.path.endsWith(`/${s.key}`)))
</script>

<template>
  <ol class="steps" aria-label="Ödeme adımları">
    <li
      v-for="(step, i) in steps"
      :key="step.key"
      class="steps__item"
      :class="{ 'steps__item--active': i === currentIndex, 'steps__item--done': i < currentIndex }"
    >
      <span class="steps__num">{{ i + 1 }}</span> {{ step.label }}
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
  list-style: none;
  margin: 0;
  padding: var(--space-4) 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
.steps__item--active,
.steps__item--done {
  color: var(--color-text);
  font-weight: 600;
}
.steps__item--active .steps__num {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-on-primary);
}
.steps__num {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid currentColor;
  border-radius: 50%;
  margin-right: var(--space-1);
}
</style>
