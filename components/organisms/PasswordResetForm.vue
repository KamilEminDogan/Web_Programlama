<script setup lang="ts">
const { resetPassword } = useAuth()
const email = ref('')
const error = ref('')
const loading = ref(false)
const sent = ref(false)

async function submit(): Promise<void> {
  error.value = validateEmail(email.value)
  if (error.value) return
  loading.value = true
  const result = await resetPassword(email.value)
  loading.value = false
  if (result.ok) sent.value = true
  else error.value = result.message ?? ''
}
</script>

<template>
  <p v-if="sent" role="status">
    Bu adrese kayıtlı bir hesap varsa şifre yenileme bağlantısı gönderdik. Gelen kutunuzu ve spam klasörünü kontrol edin.
  </p>
  <form v-else class="form" novalidate @submit.prevent="submit">
    <MoleculeFormField v-slot="{ id, invalid }" label="E-posta" :error="error">
      <AtomInput :id="id" v-model="email" type="email" autocomplete="email" :invalid="invalid" />
    </MoleculeFormField>
    <AtomButton type="submit" block :loading="loading">Bağlantı Gönder</AtomButton>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  gap: var(--space-4);
}
</style>
