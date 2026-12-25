<script setup lang="ts">
// CSR · Ödeme 1. adım: kayıtlı adreslerden seç veya yeni adres ekle.
import { useCheckoutStore } from '~/stores/checkout'
import { useUiStore } from '~/stores/ui'
import type { Address } from '~/types'

const checkout = useCheckoutStore()
const ui = useUiStore()
const { addresses, load } = useAddresses()

const { status, error, refresh } = await useAsyncData('checkout-addresses', load)
const selectedId = ref(checkout.address?.id ?? '')
watch(
  addresses,
  (list) => {
    if (!list.some((a) => a.id === selectedId.value)) selectedId.value = list[0]?.id ?? ''
  },
  { immediate: true },
)

function onSaved(address: Address): void {
  selectedId.value = address.id
}
async function next(): Promise<void> {
  const address = addresses.value.find((a) => a.id === selectedId.value)
  if (!address) return
  checkout.setAddress(address)
  await navigateTo('/odeme/kargo')
}
</script>

<template>
  <section class="step">
    <h1>Nereye gönderelim?</h1>
    <AtomSkeleton v-if="status === 'pending'" height="120px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Adresler yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <template v-else>
      <MoleculeEmptyState v-if="!addresses.length" icon="pin" title="Kayıtlı adresiniz yok" text="Siparişi tamamlamak için bir teslimat adresi ekleyin." />
      <div v-for="a in addresses" :key="a.id" class="panel step__option" :class="{ 'step__option--on': a.id === selectedId }">
        <AtomRadio v-model="selectedId" name="adres" :value="a.id"><MoleculeAddressText :address="a" /></AtomRadio>
        <AtomIconButton :label="`${a.title} adresini düzenle`" @click="ui.openModal('address', a.id)"><AtomIcon name="edit" /></AtomIconButton>
      </div>
      <div class="step__actions">
        <AtomButton variant="secondary" @click="ui.openModal('address')"><AtomIcon name="plus" :size="16" /> Yeni Adres Ekle</AtomButton>
        <AtomButton :disabled="!selectedId" @click="next">Kargoya Geç</AtomButton>
      </div>
    </template>
    <OrganismAddressModal @saved="onSaved" />
  </section>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-4);
}
.step h1 {
  margin: 0;
}
.step__option {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.step__option--on {
  border-color: var(--color-primary);
}
.step__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
}
</style>
