<script setup lang="ts">
// Arama satırı: büyüteç, metin alanı, ARA ve kapat düğmesi. Sonuçları OrganismSearchBox yükler.
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [query: string]; close: [] }>()
const input = ref<HTMLInputElement | null>(null)

onMounted(() => input.value?.focus())
function onSubmit(): void {
  const q = model.value.trim()
  if (q) emit('submit', q)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="onSubmit">
    <AtomIcon name="search" :size="16" />
    <input ref="input" v-model="model" type="text" class="search-bar__input" placeholder="Ne aramak istersin?" aria-label="Ara" autocomplete="off" enterkeyhint="search" />
    <button type="submit" class="search-bar__submit">Ara</button>
    <AtomIconButton label="Aramayı kapat" @click="emit('close')"><AtomIcon name="close" :size="20" /></AtomIconButton>
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  padding-left: 12px;
  border: 1px solid #908e97;
}
.search-bar__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 12px;
}
.search-bar__submit {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  text-decoration: underline;
}
</style>
