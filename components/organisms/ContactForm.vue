<script setup lang="ts">
// İletişim formu (simülasyon): alanlar doğrulanır, mesaj bir yere gönderilmez ve bu kullanıcıya söylenir.
import type { SelectOption } from '~/types'

const topics: SelectOption[] = ['Siparişim', 'İade ve değişim', 'Ürün bilgisi', 'Diğer'].map((t) => ({ value: t, label: t }))
const form = reactive({ name: '', email: '', topic: '', message: '' })
const errors = reactive({ name: '', email: '', topic: '', message: '' })
const sent = ref(false)

function submit(): void {
  errors.name = validateRequired(form.name, 'Ad soyad')
  errors.email = validateEmail(form.email)
  errors.topic = validateRequired(form.topic, 'Konu')
  errors.message = form.message.trim().length < 20 ? 'Mesajınız en az 20 karakter olmalıdır.' : ''
  sent.value = !Object.values(errors).some(Boolean)
}
</script>

<template>
  <p v-if="sent" class="panel" role="status">
    Teşekkürler {{ form.name }}, form doğru dolduruldu. Bu bir öğrenci projesi olduğu için mesaj gerçekte gönderilmedi.
  </p>
  <form v-else class="contact" novalidate @submit.prevent="submit">
    <MoleculeFormField v-slot="{ id, invalid }" label="Ad soyad" :error="errors.name">
      <AtomInput :id="id" v-model="form.name" autocomplete="name" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email">
      <AtomInput :id="id" v-model="form.email" type="email" autocomplete="email" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Konu" :error="errors.topic">
      <AtomSelect :id="id" v-model="form.topic" :options="topics" placeholder="Seçin" :invalid="invalid" />
    </MoleculeFormField>
    <MoleculeFormField v-slot="{ id, invalid }" label="Mesajınız" :error="errors.message">
      <AtomTextarea :id="id" v-model="form.message" :invalid="invalid" />
    </MoleculeFormField>
    <AtomButton type="submit">Mesajı Gönder</AtomButton>
  </form>
</template>

<style scoped>
.contact {
  display: grid;
  justify-items: stretch;
  gap: var(--space-4);
  max-width: 520px;
}
</style>
