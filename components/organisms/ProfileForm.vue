<script setup lang="ts">
// Profil bilgileri formu (Firestore users/{uid}).
import { useAuthStore } from '~/stores/auth'
import type { ProfileInput, SelectOption } from '~/types'

const auth = useAuthStore()
const { saveProfile } = useAuth()
const toast = useToast()

const form = reactive({ firstName: '', lastName: '', phone: '', birthDate: '', gender: '' })
const errors = reactive({ firstName: '', lastName: '', phone: '' })
const loading = ref(false)
const genders: SelectOption[] = [
  { value: '', label: 'Seçilmedi' },
  { value: 'kadin', label: 'Kadın' },
  { value: 'erkek', label: 'Erkek' },
  { value: 'belirtmek-istemiyorum', label: 'Belirtmek istemiyorum' },
]

watch(
  () => auth.profile,
  (p) => {
    if (p) Object.assign(form, { firstName: p.firstName, lastName: p.lastName, phone: p.phone ?? '', birthDate: p.birthDate ?? '', gender: p.gender ?? '' })
  },
  { immediate: true },
)

function toGender(value: string): ProfileInput['gender'] {
  return value === 'kadin' || value === 'erkek' || value === 'belirtmek-istemiyorum' ? value : undefined
}

async function submit(): Promise<void> {
  errors.firstName = validateRequired(form.firstName, 'Ad')
  errors.lastName = validateRequired(form.lastName, 'Soyad')
  errors.phone = form.phone ? validatePhone(form.phone) : ''
  if (Object.values(errors).some(Boolean)) return
  loading.value = true
  const result = await saveProfile({ ...form, gender: toGender(form.gender) })
  loading.value = false
  if (result.ok) toast.success('Bilgileriniz kaydedildi.')
  else toast.error(result.message ?? 'Kaydedilemedi.')
}
</script>

<template>
  <form class="panel profile" novalidate @submit.prevent="submit">
    <MoleculeFormField v-slot="{ id }" label="E-posta" hint="E-posta adresi değiştirilemez." class="profile__full">
      <AtomInput :id="id" :model-value="auth.sessionUser?.email ?? ''" type="email" disabled />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName">
      <AtomInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName">
      <AtomInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Cep telefonu" hint="İsteğe bağlı" :error="errors.phone">
      <AtomInput :id="id" v-model="form.phone" type="tel" autocomplete="tel" placeholder="05xx xxx xx xx" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id }" label="Cinsiyet" hint="İsteğe bağlı">
      <AtomSelect :id="id" v-model="form.gender" :options="genders" />
    </MoleculeFormField>
    <AtomButton type="submit" :loading="loading" class="profile__submit">Bilgileri Kaydet</AtomButton>
  </form>
</template>

<style scoped>
.profile {
  display: grid;
  gap: var(--space-4);
}
.profile__submit {
  justify-self: start;
}
@media (min-width: 600px) {
  .profile {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
  .profile__full {
    grid-column: 1 / -1;
  }
}
</style>
