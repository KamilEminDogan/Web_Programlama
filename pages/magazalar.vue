<script setup lang="ts">
import type { ApiResponse, SelectOption, Store } from '~/types'

// SSR · Mağazalarımız. Şehir seçimi URL'de (?sehir=Ankara) → API'de ?city=
const route = useRoute()
const router = useRouter()
const { $api } = useNuxtApp()

// Şehir listesi için tüm mağazalar bir kez çekilir; filtre istemci tarafında değil API'de yapılır.
const { data: allStores } = await useAsyncData('stores-all', () =>
  $api<ApiResponse<Store[]>>('/api/stores').then((r) => r.data),
)

const city = computed<string>({
  get: () => (typeof route.query.sehir === 'string' ? route.query.sehir : ''),
  set: (v) => void router.replace({ query: v ? { sehir: v } : {} }),
})

const { data: stores, status, error, refresh } = await useAsyncData(
  () => `stores-${city.value}`,
  () => $api<ApiResponse<Store[]>>('/api/stores', { query: city.value ? { city: city.value } : {} }).then((r) => r.data),
)

const cityOptions = computed<SelectOption[]>(() => [
  { value: '', label: 'Tüm şehirler' },
  ...[...new Set((allStores.value ?? []).map((s) => s.city))].sort((a, b) => a.localeCompare(b, 'tr')).map((c) => ({ value: c, label: c })),
])

usePageSeo('Mağazalarımız', 'Size en yakın mağazayı bulun: adres, telefon ve çalışma saatleri.')
</script>

<template>
  <div class="container stores">
    <MoleculeBreadcrumb :items="[{ label: 'Mağazalarımız' }]" />
    <h1 class="stores__title">Mağazalarımız</h1>

    <div class="stores__filter">
      <MoleculeFormField label="Şehir seçin" v-slot="{ id }">
        <AtomSelect :id="id" v-model="city" :options="cityOptions" />
      </MoleculeFormField>
      <p class="stores__count">{{ stores?.length ?? 0 }} mağaza</p>
    </div>

    <div v-if="status === 'pending'" class="stores__grid">
      <AtomSkeleton v-for="i in 6" :key="i" height="140px" />
    </div>
    <MoleculeEmptyState v-else-if="error" icon="info" title="Mağazalar yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!stores?.length" icon="store" title="Bu şehirde mağazamız bulunmuyor" />
    <ul v-else class="stores__grid">
      <li v-for="s in stores" :key="s.id" class="store">
        <h2 class="store__name"><AtomIcon name="store" :size="18" /> {{ s.name }}</h2>
        <p>{{ s.address }}</p>
        <p><strong>Telefon:</strong> {{ s.phone }}</p>
        <p><strong>Çalışma saatleri:</strong> {{ s.hours }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.stores__title {
  margin: 0 0 var(--space-4);
  font-size: var(--fs-xl);
  text-transform: uppercase;
}
.stores__filter {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  max-width: 480px;
  margin-bottom: var(--space-6);
}
.stores__filter > :first-child {
  flex: 1;
}
.stores__count {
  margin: 0 0 var(--space-3);
  font-size: var(--fs-sm);
  color: var(--color-text-muted);
}
.stores__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-4);
}
.store {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  font-size: var(--fs-sm);
}
.store__name {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin: 0 0 var(--space-2);
  font-size: var(--fs-md);
}
.store p {
  margin: var(--space-1) 0;
}
@media (min-width: 768px) {
  .stores__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .stores__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
