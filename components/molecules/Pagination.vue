<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ 'update:page': [page: number] }>()

/** 1 … 4 5 [6] 7 8 … 20 biçiminde sayfa listesi; 0 = üç nokta */
const pages = computed<number[]>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const list = new Set<number>([1, totalPages, page - 1, page, page + 1])
  const sorted = [...list].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b)
  const result: number[] = []
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1]
    if (prev !== undefined && p - prev > 1) result.push(0)
    result.push(p)
  })
  return result
})

function go(p: number): void {
  if (p >= 1 && p <= props.totalPages && p !== props.page) emit('update:page', p)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <AtomIconButton label="Önceki sayfa" :disabled="page <= 1" @click="go(page - 1)">
      <AtomIcon name="chevron-left" />
    </AtomIconButton>
    <template v-for="(p, i) in pages" :key="`${p}-${i}`">
      <span v-if="p === 0" class="pagination__dots">…</span>
      <button
        v-else
        type="button"
        class="pagination__page"
        :class="{ 'pagination__page--active': p === page }"
        :aria-current="p === page ? 'page' : undefined"
        @click="go(p)"
      >
        {{ p }}
      </button>
    </template>
    <AtomIconButton label="Sonraki sayfa" :disabled="page >= totalPages" @click="go(page + 1)">
      <AtomIcon name="chevron-right" />
    </AtomIconButton>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-8) 0;
}
.pagination__page {
  min-width: 40px;
  height: 40px;
  color: inherit;
  border: 1px solid transparent;
  background: none;
  font-size: var(--fs-sm);
}
.pagination__page--active {
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: 700;
}
.pagination__dots {
  padding: 0 var(--space-1);
  color: var(--color-text-muted);
}
.pagination :deep(button:disabled) {
  opacity: 0.3;
  cursor: not-allowed;
}
</style>
