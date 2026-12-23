<script setup lang="ts">
// Beden tablosu modalı. Yetişkin / çocuk / bebek tablosu ürünün cinsiyet grubuna göre seçilir.
import { useUiStore } from '~/stores/ui'
import type { Gender } from '~/types'

const props = defineProps<{ gender: Gender }>()
const ui = useUiStore()

interface SizeTable {
  columns: string[]
  rows: string[][]
}

const ADULT: SizeTable = {
  columns: ['Beden', 'Göğüs (cm)', 'Bel (cm)', 'Basen (cm)'],
  rows: [
    ['XS', '80–84', '62–66', '88–92'],
    ['S', '84–88', '66–70', '92–96'],
    ['M', '88–94', '70–76', '96–102'],
    ['L', '94–100', '76–82', '102–108'],
    ['XL', '100–106', '82–88', '108–114'],
    ['XXL', '106–112', '88–94', '114–120'],
  ],
}
const KIDS: SizeTable = {
  columns: ['Yaş', 'Boy (cm)', 'Göğüs (cm)', 'Bel (cm)'],
  rows: [
    ['5-6 Yaş', '110–116', '58–60', '54–55'],
    ['7-8 Yaş', '122–128', '62–64', '56–57'],
    ['9-10 Yaş', '134–140', '66–70', '58–60'],
    ['11-12 Yaş', '146–152', '72–76', '61–63'],
    ['13-14 Yaş', '158–164', '78–82', '64–66'],
  ],
}
const BABY: SizeTable = {
  columns: ['Ay', 'Boy (cm)', 'Kilo (kg)'],
  rows: [
    ['0-3 Ay', '56–62', '4–6'],
    ['3-6 Ay', '62–68', '6–8'],
    ['6-9 Ay', '68–74', '8–9'],
    ['9-12 Ay', '74–80', '9–10'],
    ['12-18 Ay', '80–86', '10–12'],
  ],
}

const table = computed<SizeTable>(() => {
  if (props.gender.includes('bebek')) return BABY
  if (props.gender.includes('cocuk')) return KIDS
  return ADULT
})
const isOpen = computed(() => ui.activeModal === 'size-guide')
</script>

<template>
  <MoleculeModal :open="isOpen" title="Beden Tablosu" size="md" @close="ui.closeModal()">
    <div class="size-guide">
      <table>
        <thead>
          <tr>
            <th v-for="c in table.columns" :key="c" scope="col">{{ c }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in table.rows" :key="row[0]">
            <td v-for="(cell, i) in row" :key="i">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
      <p class="size-guide__note">Ölçüler vücut ölçüsüdür ve yaklaşık değerlerdir.</p>
    </div>
  </MoleculeModal>
</template>

<style scoped>
.size-guide {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--fs-sm);
}
th,
td {
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  white-space: nowrap;
}
th {
  background: var(--color-bg-soft);
}
.size-guide__note {
  margin: var(--space-3) 0 0;
  font-size: var(--fs-xs);
  color: var(--color-text-muted);
}
</style>
