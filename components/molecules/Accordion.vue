<script setup lang="ts">
// Açılır/kapanır bölüm (SSS, filtre grupları, ürün açıklaması, mobil menü).
const open = defineModel<boolean>('open', { default: false })
defineProps<{ title: string }>()
const contentId = `acc-${useId()}`
</script>

<template>
  <div class="accordion" :class="{ 'accordion--open': open }">
    <button type="button" class="accordion__head" :aria-expanded="open" :aria-controls="contentId" @click="open = !open">
      <span>{{ title }}</span>
      <AtomIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="16" />
    </button>
    <div v-show="open" :id="contentId" class="accordion__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.accordion {
  border-bottom: 1px solid var(--color-border);
}
.accordion__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: var(--space-4) 0;
  border: 0;
  background: none;
  font-weight: 600;
  color: inherit;
  font-size: var(--fs-md);
  text-align: left;
}
.accordion__body {
  padding-bottom: var(--space-4);
  line-height: 1.6;
}
</style>
