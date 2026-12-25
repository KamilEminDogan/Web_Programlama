<script setup lang="ts">
// Genel modal kabuğu: karartma, başlık, kapat, ESC ve dışarı tıklama. İçerik slot ile verilir.
const props = withDefaults(defineProps<{ open: boolean; title?: string; size?: 'sm' | 'md' | 'lg' }>(), {
  title: undefined,
  size: 'md',
})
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
    <Transition name="modal">
      <div v-if="open" class="modal" @click.self="emit('close')">
        <div class="modal__panel" :class="`modal__panel--${size}`" role="dialog" aria-modal="true" :aria-label="title">
          <header class="modal__head">
            <h2 v-if="title" class="modal__title">{{ title }}</h2>
            <AtomIconButton label="Kapat" class="modal__close" @click="emit('close')">
              <AtomIcon name="close" />
            </AtomIconButton>
          </header>
          <div class="modal__body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background: rgba(0, 0, 0, 0.5);
}
.modal__panel {
  width: 100%;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  border-radius: var(--radius-lg);
  background: var(--color-bg);
}
.modal__panel--sm {
  max-width: 420px;
}
.modal__panel--md {
  max-width: 600px;
}
.modal__panel--lg {
  max-width: 960px;
}
.modal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--color-border);
}
.modal__title {
  margin: 0;
  font-size: var(--fs-lg);
}
.modal__close {
  margin-left: auto;
}
.modal__body {
  padding: var(--space-6);
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
