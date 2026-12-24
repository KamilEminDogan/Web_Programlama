<script setup lang="ts">
// Şifre alanı + göster/gizle düğmesi. Etiket ve hata MoleculeFormField ile verilir.
const model = defineModel<string>({ default: '' })
defineProps<{ id: string; invalid?: boolean; autocomplete: 'current-password' | 'new-password' }>()
const visible = ref(false)
</script>

<template>
  <div class="password">
    <AtomInput
      :id="id"
      v-model="model"
      class="password__input"
      :type="visible ? 'text' : 'password'"
      :autocomplete="autocomplete"
      :invalid="invalid"
    />
    <button type="button" class="password__toggle" :aria-pressed="visible" @click="visible = !visible">
      {{ visible ? 'Gizle' : 'Göster' }}
    </button>
  </div>
</template>

<style scoped>
.password {
  position: relative;
}
.password .password__input {
  padding-right: 72px;
}
.password__toggle {
  position: absolute;
  inset: 0 0 0 auto;
  padding: 0 var(--space-3);
  border: 0;
  background: none;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
</style>
