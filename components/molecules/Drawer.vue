<script setup lang="ts">
// Yandan açılan panel kabuğu (mini sepet, mobil menü, filtre paneli).
const props = withDefaults(
  defineProps<{ open: boolean; side?: 'left' | 'right'; title?: string; width?: string }>(),
  { side: 'right', title: undefined, width: '400px' },
)
const emit = defineEmits<{ close: [] }>()

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (isOpen) => {
    if (!import.meta.client) return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  },
)
onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-fade">
      <div v-if="open" class="drawer-overlay" @click="emit('close')" />
    </Transition>
    <Transition :name="`drawer-${side}`">
      <aside
        v-if="open"
        class="drawer"
        :class="`drawer--${side}`"
        :style="{ '--drawer-w': width }"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <header class="drawer__head">
          <slot name="head">
            <h2 class="drawer__title">{{ title }}</h2>
          </slot>
          <AtomIconButton label="Kapat" @click="emit('close')">
            <AtomIcon name="close" />
          </AtomIconButton>
        </header>
        <div class="drawer__body"><slot /></div>
        <footer v-if="$slots.footer" class="drawer__foot"><slot name="footer" /></footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  background: rgba(0, 0, 0, 0.45);
}
.drawer {
  position: fixed;
  top: 0;
  bottom: 0;
  z-index: calc(var(--z-drawer) + 1);
  display: flex;
  flex-direction: column;
  width: min(var(--drawer-w), 100vw);
  background: var(--color-bg);
}
.drawer--right {
  right: 0;
}
.drawer--left {
  left: 0;
}
.drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: 0 var(--space-2) 0 var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.drawer__title {
  margin: 0;
  font-size: var(--fs-md);
  text-transform: uppercase;
}
.drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 var(--space-4);
}
.drawer__foot {
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
}
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.2s;
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-right-enter-active,
.drawer-right-leave-active,
.drawer-left-enter-active,
.drawer-left-leave-active {
  transition: transform 0.25s ease;
}
.drawer-right-enter-from,
.drawer-right-leave-to {
  transform: translateX(100%);
}
.drawer-left-enter-from,
.drawer-left-leave-to {
  transform: translateX(-100%);
}
</style>
