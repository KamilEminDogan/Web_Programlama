<script setup lang="ts">
// Ödeme formu (simülasyon). Kart alanları yalnızca doğrulanır; kaydedilmez, hiçbir yere gönderilmez.
import type { PaymentForm, PaymentMethod } from '~/types'

defineProps<{ loading: boolean }>()
const emit = defineEmits<{ pay: [method: PaymentMethod] }>()

const method = ref<PaymentMethod>('kart')
const methodModel = computed({
  get: () => method.value,
  set: (v: string) => (method.value = v === 'kapida-odeme' ? 'kapida-odeme' : 'kart'),
})
const form = reactive<PaymentForm>({ cardHolder: '', cardNumber: '', expiry: '', cvc: '' })
const errors = reactive({ cardHolder: '', cardNumber: '', expiry: '', cvc: '', terms: '' })
const terms = ref(false)

// Yazarken biçimlendir: 4'lü gruplar ve AA/YY
watch(() => form.cardNumber, (v) => (form.cardNumber = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')))
watch(() => form.expiry, (v) => (form.expiry = v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(?=\d)/, '$1/')))
watch(() => form.cvc, (v) => (form.cvc = v.replace(/\D/g, '').slice(0, 3)))

function submit(): void {
  const card = method.value === 'kart'
  errors.cardHolder = card ? validateRequired(form.cardHolder, 'Kart üzerindeki isim') : ''
  errors.cardNumber = card ? validateCardNumber(form.cardNumber) : ''
  errors.expiry = card ? validateExpiry(form.expiry) : ''
  errors.cvc = card ? validateCvc(form.cvc) : ''
  errors.terms = terms.value ? '' : 'Devam etmek için kullanım koşullarını kabul edin.'
  if (Object.values(errors).some(Boolean)) return
  emit('pay', method.value)
}
</script>

<template>
  <form class="pay" novalidate @submit.prevent="submit">
    <fieldset class="pay__methods">
      <legend class="visually-hidden">Ödeme yöntemi</legend>
      <AtomRadio v-model="methodModel" name="odeme" value="kart">{{ PAYMENT_LABELS.kart }}</AtomRadio>
      <AtomRadio v-model="methodModel" name="odeme" value="kapida-odeme">{{ PAYMENT_LABELS['kapida-odeme'] }}</AtomRadio>
    </fieldset>

    <div v-if="method === 'kart'" class="pay__card">
      <p class="pay__note"><AtomIcon name="info" :size="18" /> Bu bir simülasyondur, gerçek kart bilgisi girmeyin. Deneme kartı: 4242 4242 4242 4242</p>
      <MoleculeFormField v-slot="{ id, invalid }" label="Kart üzerindeki isim" :error="errors.cardHolder" class="pay__full">
        <AtomInput :id="id" v-model="form.cardHolder" autocomplete="off" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Kart numarası" :error="errors.cardNumber" class="pay__full">
        <AtomInput :id="id" v-model="form.cardNumber" inputmode="numeric" autocomplete="off" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Son kullanma (AA/YY)" :error="errors.expiry">
        <AtomInput :id="id" v-model="form.expiry" inputmode="numeric" autocomplete="off" :invalid="invalid" />
      </MoleculeFormField>
      <MoleculeFormField v-slot="{ id, invalid }" label="Güvenlik kodu" :error="errors.cvc">
        <AtomInput :id="id" v-model="form.cvc" inputmode="numeric" autocomplete="off" :invalid="invalid" />
      </MoleculeFormField>
    </div>
    <p v-else class="pay__note"><AtomIcon name="truck" :size="18" /> Tutarı teslimat sırasında nakit veya kartla ödersiniz.</p>

    <div>
      <AtomCheckbox v-model="terms"><NuxtLink to="/kullanim-kosullari" target="_blank"><u>Kullanım koşullarını</u></NuxtLink>&nbsp;okudum, kabul ediyorum</AtomCheckbox>
      <p v-if="errors.terms" class="pay__error" role="alert">{{ errors.terms }}</p>
    </div>
    <AtomButton type="submit" size="lg" block :loading="loading">Siparişi Onayla</AtomButton>
  </form>
</template>

<style scoped>
.pay,
.pay__card {
  display: grid;
  gap: var(--space-4);
}
.pay__card {
  grid-template-columns: 1fr 1fr;
  align-items: start;
}
.pay__full,
.pay__card .pay__note {
  grid-column: 1 / -1;
}
.pay__methods {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
  margin: 0;
  padding: 0;
  border: 0;
}
.pay__note {
  display: flex;
  gap: var(--space-2);
  margin: 0;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius);
  background: var(--color-accent-soft);
  font-size: var(--fs-sm);
}
.pay__error {
  margin: var(--space-1) 0 0;
  color: var(--color-sale);
  font-size: var(--fs-xs);
}
</style>
