<script setup lang="ts">
import type { LoginForm } from '~/types'

const emit = defineEmits<{ success: [] }>()
const { login } = useAuth()

const form = reactive<LoginForm>({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })
const formError = ref('')
const loading = ref(false)

async function submit(): Promise<void> {
  errors.email = validateEmail(form.email)
  errors.password = form.password ? '' : 'Şifre zorunludur.'
  formError.value = ''
  if (errors.email || errors.password) return
  loading.value = true
  const result = await login(form)
  loading.value = false
  if (result.ok) emit('success')
  else formError.value = result.message ?? ''
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <MoleculeFormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email">
      <AtomInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Şifre" :error="errors.password">
      <MoleculePasswordField :id="id" v-model="form.password" autocomplete="current-password" :invalid="invalid" />
    </MoleculeFormField>
    <NuxtLink to="/sifremi-unuttum" class="form__link">Şifremi unuttum</NuxtLink>
    <p v-if="formError" class="form__error" role="alert">{{ formError }}</p>
    <AtomButton type="submit" block :loading="loading">Giriş Yap</AtomButton>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  gap: var(--space-4);
}
.form__link {
  justify-self: end;
  font-size: var(--fs-sm);
  text-decoration: underline;
}
.form__error {
  margin: 0;
  color: var(--color-sale);
  font-size: var(--fs-sm);
}
</style>
