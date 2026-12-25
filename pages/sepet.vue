<script setup lang="ts">
import { FREE_SHIPPING_LIMIT } from '~/stores/cart'

// CSR · Sepet (kullanıcıya özel, SEO gerekmez)
useSeoMeta({ title: 'Sepetim', robots: 'noindex' })
const { items, totals, isEmpty, updateQuantity, remove, goToCheckout } = useCart()
const media = useMediaUrl()
const remaining = computed(() => Math.max(0, FREE_SHIPPING_LIMIT - (totals.value.total - totals.value.shipping)))
</script>

<template>
  <div class="container">
    <nav class="cart__tabs" aria-label="Sepet ve favoriler">
      <NuxtLink to="/" aria-label="Alışverişe dön"><AtomIcon name="chevron-left" :size="18" /></NuxtLink>
      <h1>Alışveriş sepeti</h1>
      <NuxtLink to="/favorilerim">Favorilerim <AtomIcon name="heart" :size="12" /></NuxtLink>
    </nav>
    <MoleculeEmptyState v-if="isEmpty" icon="bag" title="Sepetiniz boş" text="Beğendiğiniz ürünleri ekleyin, burada sizi beklesin.">
      <AtomButton to="/kampanyalar/yeni-sezon">Yeni Gelenlere Bak</AtomButton>
    </MoleculeEmptyState>
    <div v-else class="cart">
      <section aria-label="Sepetteki ürünler">
        <MoleculeCartItem
          v-for="item in items"
          :key="item.sku"
          :item="item"
          :image-url="media(item.image)"
          @update:quantity="(q: number) => updateQuantity(item.sku, q)"
          @remove="remove(item.sku)"
        />
      </section>
      <aside class="panel cart__summary" aria-label="Sepet özeti">
        <h2>{{ totals.itemCount }} ürün</h2>
        <p v-if="remaining > 0">{{ formatPrice(remaining) }} daha ekleyin, kargo ücretsiz olsun.</p>
        <MoleculeCartTotals :totals="totals" />
        <AtomButton size="lg" block @click="goToCheckout">Ödemeye Geç</AtomButton>
        <NuxtLink to="/kampanyalar/yeni-sezon" class="cart__continue"><u>Alışverişe devam et</u></NuxtLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.cart__tabs {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 24px;
  font-size: 12px;
}
.cart__tabs h1 {
  margin: 0;
  padding-bottom: 2px;
  border-bottom: 1px solid;
  font-size: 12px;
  font-weight: 500;
}
.cart {
  display: grid;
  gap: var(--space-8);
}
.cart__summary {
  display: grid;
  align-content: start;
  gap: var(--space-4);
}
.cart__summary h2,
.cart__summary p {
  margin: 0;
}
.cart__continue {
  text-align: center;
}
@media (min-width: 1024px) {
  .cart {
    grid-template-columns: 1fr 380px;
  }
  .cart__summary {
    position: sticky;
    top: 170px;
    align-self: start;
  }
}
</style>
