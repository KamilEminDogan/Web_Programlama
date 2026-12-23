<script setup lang="ts">
// Arama kutusu: hedef sitedeki gibi ince çerçeveli, şeffaf zeminli, büyük harf ipucu.
// Renk üst öğeden gelir (currentColor): şeffaf header'da beyaz, normalde koyu.
// Öneri listesi ve API çağrısı OrganismSearchBox'ta.
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: 'Ne aramak istersin?' })
const emit = defineEmits<{ submit: [query: string]; focus: []; escape: [] }>()

function onSubmit(): void {
  const q = model.value.trim()
  if (q) emit('submit', q)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <AtomIcon name="search" :size="16" class="search-bar__icon" />
    <AtomInput
      v-model="model"
      type="search"
      class="search-bar__input"
      :placeholder="placeholder"
      aria-label="Ara"
      autocomplete="off"
      @focus="emit('focus')"
      @keydown.esc="emit('escape')"
    />
    <button v-if="model" type="button" class="search-bar__clear" aria-label="Temizle" @click="model = ''">
      <AtomIcon name="close" :size="14" />
    </button>
  </form>
</template>

<style scoped>
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  color: inherit;
}
.search-bar__icon {
  position: absolute;
  left: var(--space-3);
  pointer-events: none;
}
.search-bar .search-bar__input {
  height: 36px;
  padding-left: 34px;
  padding-right: 8px;
  background: transparent;
  border: 1px solid currentColor;
  color: inherit;
  font-size: var(--fs-xs);
  font-weight: var(--fw-regular);
  text-transform: uppercase;
}
.search-bar .search-bar__input::placeholder {
  color: inherit;
  opacity: 1;
}
.search-bar__input::-webkit-search-cancel-button {
  display: none;
}
.search-bar__clear {
  position: absolute;
  right: var(--space-2);
  border: 0;
  background: none;
  color: inherit;
  display: grid;
  place-items: center;
  padding: var(--space-1);
}
</style>
