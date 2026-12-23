<script setup lang="ts">
withDefaults(defineProps<{ spacing?: 'none' | 'sm' | 'md' | 'lg' }>(), { spacing: 'md' })
</script>

<template>
  <hr class="divider" :class="`divider--${spacing}`" />
</template>

<style scoped>
.divider {
  border: 0;
  border-top: 1px solid var(--color-border);
}
.divider--none {
  margin: 0;
}
.divider--sm {
  margin: var(--space-2) 0;
}
.divider--md {
  margin: var(--space-4) 0;
}
.divider--lg {
  margin: var(--space-8) 0;
}
</style>
