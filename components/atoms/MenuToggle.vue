<script setup lang="ts">
// Üç ince çizgili menü düğmesi; açıkken çizgiler çarpıya döner.
defineProps<{ open: boolean }>()
</script>

<template>
  <button type="button" class="toggle" :class="{ 'toggle--open': open }" :aria-label="open ? 'Menüyü kapat' : 'Menüyü aç'" :aria-expanded="open">
    <span /><span /><span />
  </button>
</template>

<style scoped>
.toggle {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 8px;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}
.toggle span {
  width: 19px;
  height: 1px;
  background: currentColor;
  transition: opacity 0.3s, transform 0.3s;
}
.toggle--open span:nth-child(1) {
  transform: translateY(9px) rotate(45deg) scaleX(1.4);
}
.toggle--open span:nth-child(2) {
  opacity: 0;
}
.toggle--open span:nth-child(3) {
  transform: translateY(-9px) rotate(-45deg) scaleX(1.4);
}
</style>
