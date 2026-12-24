<script setup lang="ts">
import type { RegisterForm } from '~/types'

const emit = defineEmits<{ success: [] }>()
const { register } = useAuth()
const toast = useToast()

const form = reactive<RegisterForm>({ firstName: '', lastName: '', email: '', password: '', acceptTerms: false })
const errors = reactive({ firstName: '', lastName: '', email: '', password: '', acceptTerms: '' })
const formError = ref('')
const loading = ref(false)

async function submit(): Promise<void> {
  errors.firstName = validateRequired(form.firstName, 'Ad')
  errors.lastName = validateRequired(form.lastName, 'Soyad')
  errors.email = validateEmail(form.email)
  errors.password = validateNewPassword(form.password)
  errors.acceptTerms = form.acceptTerms ? '' : 'Devam etmek için koşulları kabul edin.'
  formError.value = ''
  if (Object.values(errors).some(Boolean)) return
  loading.value = true
  const result = await register(form)
  loading.value = false
  if (!result.ok) {
    formError.value = result.message ?? ''
    return
  }
  if (result.message) toast.info(result.message)
  else toast.success('Hesabınız oluşturuldu.')
  emit('success')
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <div class="form__pair">
      <MoleculeFormField v-slot="{ id, invalid }" label="Ad" :error="errors.firstName">
        <AtomInput :id="id" v-model="form.firstName" autocomplete="given-name" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Soyad" :error="errors.lastName">
        <AtomInput :id="id" v-model="form.lastName" autocomplete="family-name" :invalid="invalid" />
      </MoleculeFormField>
    </div>
    <MoleculeFormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email">
      <AtomInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Şifre" :error="errors.password" hint="En az 8 karakter, bir harf ve bir rakam">
      <MoleculePasswordField :id="id" v-model="form.password" autocomplete="new-password" :invalid="invalid" />
    </MoleculeFormField>
    <div>
      <AtomCheckbox v-model="form.acceptTerms" :invalid="Boolean(errors.acceptTerms)">
        Kullanım koşullarını okudum ve kabul ediyorum.
      </AtomCheckbox>
      <NuxtLink to="/kullanim-kosullari" target="_blank" class="form__link">Koşulları oku</NuxtLink>
      <p v-if="errors.acceptTerms" class="form__error" role="alert">{{ errors.acceptTerms }}</p>
    </div>
    <p v-if="formError" class="form__error" role="alert">{{ formError }}</p>
    <AtomButton type="submit" block :loading="loading">Üye Ol</AtomButton>
  </form>
</template>

<style scoped>
.form,
.form__pair {
  display: grid;
  gap: var(--space-4);
}
.form__link {
  display: inline-block;
  margin: var(--space-1) 0 0 26px;
  font-size: var(--fs-sm);
  text-decoration: underline;
}
.form__error {
  margin: var(--space-1) 0 0;
  color: var(--color-sale);
  font-size: var(--fs-sm);
}
@media (min-width: 768px) {
  .form__pair {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
