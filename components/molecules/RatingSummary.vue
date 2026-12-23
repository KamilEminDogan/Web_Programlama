<script setup lang="ts">
withDefaults(defineProps<{ rating: number; count: number; size?: number; showValue?: boolean }>(), {
  size: 14,
  showValue: false,
})
</script>

<template>
  <span class="rating-summary">
    <AtomRating :value="rating" :size="size" />
    <span v-if="showValue" class="rating-summary__value">{{ rating.toFixed(1) }}</span>
    <span class="rating-summary__count">({{ count }})</span>
  </span>
</template>

<style scoped>
.rating-summary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--fs-xs);
}
.rating-summary__value {
  font-weight: 700;
}
.rating-summary__count {
  color: var(--color-text-muted);
}
</style>
