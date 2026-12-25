<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

// CSR · Adres defteri: ekle, düzenle, sil
useSeoMeta({ title: 'Adreslerim', robots: 'noindex' })
const ui = useUiStore()
const toast = useToast()
const { addresses, load, remove } = useAddresses()
const { status, error, refresh } = await useAsyncData('addresses', load)
const confirmId = ref('')
const removing = ref(false)

async function confirmRemove(): Promise<void> {
  removing.value = true
  try {
    await remove(confirmId.value)
    toast.info('Adres silindi.')
    confirmId.value = ''
  } catch {
    toast.error('Adres silinemedi. Tekrar deneyin.')
  } finally {
    removing.value = false
  }
}
</script>

<template>
  <section>
    <header class="adr__head">
      <h1>Adreslerim</h1>
      <AtomButton @click="ui.openModal('address')"><AtomIcon name="plus" :size="16" /> Yeni Adres</AtomButton>
    </header>
    <AtomSkeleton v-if="status === 'pending'" height="140px" />
    <MoleculeEmptyState v-else-if="error" icon="info" title="Adresler yüklenemedi">
      <AtomButton variant="secondary" @click="() => refresh()">Tekrar Dene</AtomButton>
    </MoleculeEmptyState>
    <MoleculeEmptyState v-else-if="!addresses.length" icon="pin" title="Kayıtlı adresiniz yok" text="Ekleyeceğiniz adres ödeme adımında hazır gelir." />
    <ul v-else class="adr__list">
      <li v-for="a in addresses" :key="a.id" class="panel">
        <AtomBadge v-if="a.isDefault" variant="sale">Varsayılan</AtomBadge>
        <MoleculeAddressText :address="a" />
        <div class="adr__actions">
          <AtomButton size="sm" variant="secondary" @click="ui.openModal('address', a.id)">Düzenle</AtomButton>
          <AtomButton size="sm" variant="ghost" @click="confirmId = a.id">Sil</AtomButton>
        </div>
      </li>
    </ul>

    <OrganismAddressModal />
    <MoleculeModal :open="Boolean(confirmId)" title="Adres silinsin mi?" size="sm" @close="confirmId = ''">
      <p>Bu adres kalıcı olarak silinir. Önceki siparişleriniz etkilenmez.</p>
      <div class="adr__actions">
        <AtomButton :loading="removing" @click="confirmRemove">Adresi Sil</AtomButton>
        <AtomButton variant="ghost" @click="confirmId = ''">Vazgeç</AtomButton>
      </div>
    </MoleculeModal>
  </section>
</template>

<style scoped>
.adr__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.adr__list {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}
.adr__list li {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--space-3);
}
.adr__actions {
  display: flex;
  gap: var(--space-2);
}
@media (min-width: 768px) {
  .adr__list {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
