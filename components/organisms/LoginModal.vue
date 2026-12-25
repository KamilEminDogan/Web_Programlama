<script setup lang="ts">
// Giriş penceresi: sayfadan ayrılmadan giriş. Yükü varsa (ör. /odeme/adres) girişten sonra oraya gider.
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const route = useRoute()
const isOpen = computed(() => ui.activeModal === 'login')
const target = computed(() => ui.modalPayload)

async function done(): Promise<void> {
  const next = target.value
  ui.closeModal()
  if (next) await navigateTo(safeRedirect(next, '/'))
}
</script>

<template>
  <MoleculeModal :open="isOpen" title="Devam etmek için giriş yapın" size="sm" @close="ui.closeModal()">
    <OrganismLoginForm @success="done" />
    <p>
      Hesabınız yok mu?
      <NuxtLink :to="{ path: '/uye-ol', query: { redirect: target ?? route.fullPath } }" @click="ui.closeModal()"><u>Üye olun</u></NuxtLink>
    </p>
  </MoleculeModal>
</template>
