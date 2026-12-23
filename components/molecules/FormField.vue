<script setup lang="ts">
// Etiket + alan + hata/ipucu metni. Alan slot ile verilir (AtomInput, AtomSelect…).
// Slot'a `id` ve `invalid` değerleri prop olarak geçilir:
// <MoleculeFormField label="E-posta" :error="errors.email" v-slot="{ id, invalid }">
//   <AtomInput :id="id" v-model="form.email" :invalid="invalid" />
// </MoleculeFormField>
const props = withDefaults(
  defineProps<{ label: string; error?: string; hint?: string; required?: boolean; id?: string }>(),
  { error: undefined, hint: undefined, required: false, id: undefined },
)
const autoId = useId()
const fieldId = computed(() => props.id ?? `field-${autoId}`)
</script>

<template>
  <div class="field" :class="{ 'field--error': error }">
    <label :for="fieldId" class="field__label">
      {{ label }}<span v-if="required" class="field__req" aria-hidden="true">*</span>
    </label>
    <slot :id="fieldId" :invalid="Boolean(error)" />
    <p v-if="error" class="field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: var(--space-1);
}
.field__label {
  font-size: var(--fs-sm);
  font-weight: 600;
}
.field__req {
  color: var(--color-sale);
  margin-left: 2px;
}
.field__error,
.field__hint {
  margin: 0;
  font-size: var(--fs-xs);
}
.field__error {
  color: var(--color-sale);
}
.field__hint {
  color: var(--color-text-muted);
}
</style>
