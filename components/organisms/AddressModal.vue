<script setup lang="ts">
// Adres ekleme / düzenleme penceresi. ui.openModal('address') → yeni, ui.openModal('address', id) → düzenle.
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'
import type { Address, AddressInput, SelectOption } from '~/types'

const emit = defineEmits<{ saved: [address: Address] }>()
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const { addresses, save } = useAddresses()

const isOpen = computed(() => ui.activeModal === 'address')
const editing = computed(() => addresses.value.find((a) => a.id === ui.modalPayload))
const cityOptions: SelectOption[] = CITIES.map((c) => ({ value: c, label: c }))

function blank(): AddressInput {
  return {
    title: '', firstName: auth.profile?.firstName ?? '', lastName: auth.profile?.lastName ?? '', phone: auth.profile?.phone ?? '',
    city: '', district: '', neighborhood: '', line: '', isDefault: false,
  }
}
const form = reactive<AddressInput>(blank())
const errors = reactive({ title: '', firstName: '', lastName: '', phone: '', city: '', district: '', neighborhood: '', line: '' })
const loading = ref(false)

watch(isOpen, (open) => {
  if (!open) return
  const source = editing.value
  if (source) {
    const { id: _id, ...rest } = source
    Object.assign(form, rest)
  } else Object.assign(form, blank())
  Object.assign(errors, { title: '', firstName: '', lastName: '', phone: '', city: '', district: '', neighborhood: '', line: '' })
})

async function submit(): Promise<void> {
  errors.title = validateRequired(form.title, 'Adres başlığı')
  errors.firstName = validateRequired(form.firstName, 'Ad')
  errors.lastName = validateRequired(form.lastName, 'Soyad')
  errors.phone = validatePhone(form.phone)
  errors.city = validateRequired(form.city, 'İl')
  errors.district = validateRequired(form.district, 'İlçe')
  errors.neighborhood = validateRequired(form.neighborhood, 'Mahalle')
  errors.line = form.line.trim().length < 10 ? 'Sokak, bina ve daire bilgisini yazın (en az 10 karakter).' : ''
  if (Object.values(errors).some(Boolean)) return
  loading.value = true
  try {
    const saved = await save({ ...form }, editing.value?.id)
    toast.success('Adres kaydedildi.')
    emit('saved', saved)
    ui.closeModal()
  } catch {
    toast.error('Adres kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <MoleculeModal :open="isOpen" :title="editing ? 'Adresi düzenle' : 'Yeni adres'" @close="ui.closeModal()">
    <form class="af" novalidate @submit.prevent="submit">
      <MoleculeFormField v-slot="{ id, invalid }" label="Adres başlığı" hint="Örneğin Ev veya İş" :error="errors.title" class="af__full">
        <AtomInput :id="id" v-model="form.title" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName">
        <AtomInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName">
        <AtomInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Cep telefonu" :error="errors.phone">
        <AtomInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" placeholder="05xx xxx xx xx" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="İl" :error="errors.city">
        <AtomSelect :id="id" v-model="form.city" :options="cityOptions" placeholder="Seçin" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="İlçe" :error="errors.district">
        <AtomInput :id="id" v-model="form.district" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Mahalle" :error="errors.neighborhood">
        <AtomInput :id="id" v-model="form.neighborhood" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Açık adres" :error="errors.line" class="af__full">
        <AtomTextarea :id="id" v-model="form.line" :invalid="invalid" />
      </MoleculeFormField>
      <AtomCheckbox v-model="form.isDefault" class="af__full">Varsayılan adresim olsun</AtomCheckbox>
      <AtomButton type="submit" block :loading="loading" class="af__full">Adresi Kaydet</AtomButton>
    </form>
  </MoleculeModal>
</template>

<style scoped>
.af {
  display: grid;
  gap: var(--space-4);
}
@media (min-width: 600px) {
  .af {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
  .af__full {
    grid-column: 1 / -1;
  }
}
</style>
