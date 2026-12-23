<script setup lang="ts">
// Kalp düğmesi. Favori durumu dışarıdan prop ile gelir; store'a erişmez.
withDefaults(defineProps<{ active: boolean; variant?: 'plain' | 'circle'; size?: 'sm' | 'md' }>(), {
  variant: 'plain',
  size: 'md',
})
const emit = defineEmits<{ toggle: [] }>()
</script>

<template>
  <AtomIconButton
    :label="active ? 'Favorilerden çıkar' : 'Favorilere ekle'"
    :variant="variant"
    :size="size"
    class="fav"
    :class="{ 'fav--active': active }"
    :aria-pressed="active"
    @click.prevent.stop="emit('toggle')"
  >
    <AtomIcon :name="active ? 'heart-filled' : 'heart'" :size="size === 'sm' ? 15 : 20" />
  </AtomIconButton>
</template>

<style scoped>
.fav--active {
  color: var(--color-sale);
}
</style>
