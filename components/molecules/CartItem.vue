<script setup lang="ts">
// Sepet satırı (mini sepet ve sepet sayfası). Görsel tam URL olarak verilir; store'a erişmez.
import type { CartItem, SelectOption } from '~/types'

const props = withDefaults(defineProps<{ item: CartItem; imageUrl: string; compact?: boolean; maxQuantity?: number }>(), {
  compact: false,
  maxQuantity: 10,
})
const emit = defineEmits<{ 'update:quantity': [quantity: number]; remove: [] }>()

const qtyOptions = computed<SelectOption[]>(() =>
  Array.from({ length: Math.max(props.maxQuantity, props.item.quantity) }, (_, i) => ({
    value: String(i + 1),
    label: String(i + 1),
  })),
)
const qty = computed({
  get: () => String(props.item.quantity),
  set: (v: string) => emit('update:quantity', Number(v)),
})
</script>

<template>
  <article class="cart-item" :class="{ 'cart-item--compact': compact }">
    <NuxtLink :to="`/urun/${item.slug}`" class="cart-item__image">
      <img :src="imageUrl" :alt="item.name" loading="lazy" />
    </NuxtLink>
    <div class="cart-item__body">
      <NuxtLink :to="`/urun/${item.slug}`" class="cart-item__name">{{ item.name }}</NuxtLink>
      <p class="cart-item__variant">Renk: {{ item.color }} · Beden: {{ item.size }}</p>
      <div class="cart-item__row">
        <div class="cart-item__qty">
          <label class="visually-hidden" :for="`qty-${item.sku}`">Adet</label>
          <AtomSelect :id="`qty-${item.sku}`" v-model="qty" :options="qtyOptions" size="sm" />
        </div>
        <span class="cart-item__price">
          <AtomPrice v-if="item.originalPrice" :value="item.originalPrice * item.quantity" variant="old" size="sm" />
          <AtomPrice :value="item.unitPrice * item.quantity" :variant="item.originalPrice ? 'sale' : 'current'" size="sm" />
        </span>
      </div>
    </div>
    <AtomIconButton label="Ürünü sepetten çıkar" size="sm" class="cart-item__remove" @click="emit('remove')">
      <AtomIcon name="trash" :size="16" />
    </AtomIconButton>
  </article>
</template>

<style scoped>
.cart-item {
  position: relative;
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: var(--space-3);
  padding: var(--space-3) 0;
}
.cart-item--compact {
  grid-template-columns: 72px 1fr;
}
.cart-item__image img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.cart-item__body {
  display: grid;
  align-content: start;
  gap: var(--space-1);
  padding-right: 28px;
}
.cart-item__name {
  font-size: var(--fs-sm);
  font-weight: 600;
}
.cart-item__variant {
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--color-text-muted);
  text-transform: capitalize;
}
.cart-item__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-2);
}
.cart-item__qty {
  width: 72px;
}
.cart-item__price {
  display: grid;
  justify-items: end;
}
.cart-item .cart-item__remove {
  position: absolute;
  top: var(--space-2);
  right: 0;
}
</style>
