<script setup lang="ts">
// Header arama alanı: yazarken (300 ms debounce) öneri getirir, Enter ile /arama sayfasına gider.
import type { ApiResponse, SearchSuggestion } from '~/types'

const { $api } = useNuxtApp()
const route = useRoute()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = useDebounce(query, 300)
const open = ref(false)
const suggestions = ref<SearchSuggestion[]>([])
const loading = ref(false)

async function load(q: string): Promise<void> {
  loading.value = true
  try {
    const res = await $api<ApiResponse<SearchSuggestion[]>>('/api/search/suggestions', { query: q ? { q } : {} })
    suggestions.value = res.data
  } catch {
    suggestions.value = []
  } finally {
    loading.value = false
  }
}

watch(debounced, (q) => {
  if (open.value) void load(q.trim())
})

function onFocus(): void {
  open.value = true
  void load(query.value.trim())
}

function close(): void {
  open.value = false
}

function onFocusOut(e: FocusEvent): void {
  const next = e.relatedTarget as Node | null
  if (!next || !(e.currentTarget as HTMLElement).contains(next)) close()
}

async function submit(q: string): Promise<void> {
  close()
  await navigateTo({ path: '/arama', query: { q } })
}

watch(
  () => route.fullPath,
  () => close(),
)

const heading = computed(() => (query.value.trim() ? 'Öneriler' : 'Popüler aramalar'))
</script>

<template>
  <div class="search-box" @focusout="onFocusOut">
    <MoleculeSearchBar v-model="query" @focus="onFocus" @submit="submit" @escape="close" />
    <div v-if="open" class="search-box__panel">
      <p class="search-box__heading">{{ heading }}</p>
      <AtomSpinner v-if="loading && !suggestions.length" :size="18" />
      <p v-else-if="!suggestions.length" class="search-box__empty">Sonuç bulunamadı.</p>
      <ul v-else>
        <li v-for="s in suggestions" :key="s.type + s.link">
          <NuxtLink :to="s.link" class="search-box__item" @click="close">
            <AtomIcon :name="s.type === 'product' ? 'bag' : 'search'" :size="14" />
            <span>{{ s.label }}</span>
            <small v-if="s.type === 'category'">Kategori</small>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.search-box {
  position: relative;
  width: 100%;
}
.search-box__panel {
  /* header şeffaf/beyaz yazılıyken panel okunur kalsın */
  color: var(--color-text);
  text-transform: none;
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: calc(var(--z-header) + 1);
  padding: var(--space-3);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}
.search-box__heading {
  margin: 0 0 var(--space-2);
  font-size: var(--fs-xs);
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-muted);
}
.search-box__empty {
  margin: 0;
  font-size: var(--fs-sm);
}
.search-box ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.search-box__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) 0;
  font-size: var(--fs-sm);
}
.search-box__item:hover span {
  text-decoration: underline;
}
.search-box__item small {
  margin-left: auto;
  color: var(--color-text-muted);
}
</style>
