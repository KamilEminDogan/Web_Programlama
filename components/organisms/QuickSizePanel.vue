<script setup lang="ts">
// Ürün kartındaki "+" ile kartın altından yükselen beden listesi. Bedene basınca ürün sepete eklenir.
import { useUiStore } from '~/stores/ui'
import type { ApiResponse, Product } from '~/types'

const props = defineProps<{ slug: string }>()
const emit = defineEmits<{ close: [] }>()

const { $api } = useNuxtApp()
const { addToCart } = useCart()
const ui = useUiStore()

const { data: product, status } = useLazyAsyncData(
  `quick-${props.slug}`,
  () => $api<ApiResponse<Product>>(`/api/products/${props.slug}`).then((r) => r.data),
  { server: false },
)
const color = computed(() => {
  const p = product.value
  return p?.colors.find((c) => p.variants.some((v) => v.color === c.code && v.stock > 0))?.code ?? ''
})
function stockOf(size: string): number {
  return product.value?.variants.find((v) => v.color === color.value && v.size === size)?.stock ?? 0
}
function add(size: string): void {
  if (!product.value) return
  addToCart({ product: product.value, color: color.value, size })
  emit('close')
}
function openPreview(): void {
  emit('close')
  ui.openModal('quick-view', props.slug)
}
</script>

<template>
  <div class="qsp">
    <div class="qsp__head">
      <strong>Beden</strong>
      <AtomIconButton label="Beden listesini kapat" size="sm" @click="emit('close')"><AtomIcon name="close" :size="16" /></AtomIconButton>
    </div>
    <p v-if="status === 'error'" class="qsp__note">Bedenler yüklenemedi.</p>
    <AtomSpinner v-else-if="!product" :size="18" />
    <template v-else>
      <button v-for="s in product.sizes" :key="s" type="button" class="qsp__size" :disabled="stockOf(s) <= 0" @click="add(s)">
        {{ s }} <span v-if="stockOf(s) <= 0">Stokta yok</span>
      </button>
      <button type="button" class="qsp__preview" @click="openPreview">Hızlı bakış</button>
    </template>
  </div>
</template>

<style scoped>
.qsp {
  position: absolute;
  inset: auto 0 0;
  z-index: 2;
  max-height: 100%;
  overflow-y: auto;
  padding: 10px;
  background: var(--color-bg);
  font-size: 12px;
}
.qsp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
}
.qsp__head strong {
  font-weight: 500;
}
.qsp__size {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0 16px 0 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  line-height: 40px;
}
.qsp__size:hover:not(:disabled) {
  font-weight: 500;
}
.qsp__size:disabled {
  color: #908e97;
  cursor: not-allowed;
}
.qsp__preview {
  padding: 8px 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  text-decoration: underline;
}
.qsp__note {
  margin: 8px 0;
}
</style>
