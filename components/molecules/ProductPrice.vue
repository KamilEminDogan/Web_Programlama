<script setup lang="ts">
// Ürün fiyat bloğu: indirim varsa eski fiyat + yüzde rozeti + kırmızı yeni fiyat.
const props = withDefaults(
  defineProps<{ price: number; originalPrice: number | null; size?: 'sm' | 'md' | 'lg'; showPercent?: boolean }>(),
  { size: 'md', showPercent: true },
)
const percent = computed(() => discountPercent(props.originalPrice, props.price))
</script>

<template>
  <div class="product-price" :class="`product-price--${size}`">
    <template v-if="percent > 0">
      <AtomBadge v-if="showPercent" variant="sale">%{{ percent }}</AtomBadge>
      <span class="product-price__values">
        <AtomPrice :value="originalPrice ?? price" variant="old" :size="size === 'lg' ? 'md' : 'sm'" />
        <AtomPrice :value="price" variant="sale" :size="size" />
      </span>
    </template>
    <AtomPrice v-else :value="price" :size="size" />
  </div>
</template>

<style scoped>
.product-price {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.product-price__values {
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-2);
  flex-wrap: wrap;
}
</style>
