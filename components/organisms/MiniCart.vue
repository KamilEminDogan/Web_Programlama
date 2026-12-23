<script setup lang="ts">
// Mini sepet çekmecesi: ürünler, ücretsiz kargo ilerlemesi, ara toplam, sepete git / tamamla.
import { FREE_SHIPPING_LIMIT } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const { items, totals, isEmpty, updateQuantity, remove } = useCart()
const media = useMediaUrl()

const isOpen = computed(() => ui.activeDrawer === 'mini-cart')
const remaining = computed(() => Math.max(0, FREE_SHIPPING_LIMIT - (totals.value.total - totals.value.shipping)))
const progress = computed(() => Math.min(100, ((FREE_SHIPPING_LIMIT - remaining.value) / FREE_SHIPPING_LIMIT) * 100))
</script>

<template>
  <MoleculeDrawer :open="isOpen" side="right" :title="`Sepetim (${totals.itemCount})`" @close="ui.closeDrawer()">
    <MoleculeEmptyState v-if="isEmpty" icon="bag" title="Sepetinizde ürün bulunmamaktadır.">
      <AtomButton variant="secondary" @click="ui.closeDrawer()">Alışverişe Devam Et</AtomButton>
    </MoleculeEmptyState>

    <template v-else>
      <div class="mini-cart__shipping">
        <p v-if="remaining > 0">
          <strong>{{ formatPrice(remaining) }}</strong> daha ekleyin, kargo bedava!
        </p>
        <p v-else><AtomIcon name="truck" :size="16" /> Kargonuz ücretsiz.</p>
        <span class="mini-cart__bar"><span :style="{ width: `${progress}%` }" /></span>
      </div>
      <MoleculeCartItem
        v-for="item in items"
        :key="item.sku"
        :item="item"
        :image-url="media(item.image)"
        compact
        @update:quantity="(q: number) => updateQuantity(item.sku, q)"
        @remove="remove(item.sku)"
      />
    </template>

    <template v-if="!isEmpty" #footer>
      <dl class="mini-cart__totals">
        <div v-if="totals.discount > 0">
          <dt>İndirim</dt>
          <dd class="mini-cart__discount">-{{ formatPrice(totals.discount) }}</dd>
        </div>
        <div>
          <dt>Kargo</dt>
          <dd>{{ totals.shipping ? formatPrice(totals.shipping) : 'Ücretsiz' }}</dd>
        </div>
        <div class="mini-cart__grand">
          <dt>Toplam</dt>
          <dd>{{ formatPrice(totals.total) }}</dd>
        </div>
      </dl>
      <div class="mini-cart__actions">
        <AtomButton variant="secondary" to="/sepet" block @click="ui.closeDrawer()">Sepete Git</AtomButton>
        <AtomButton to="/odeme/adres" block @click="ui.closeDrawer()">Siparişi Tamamla</AtomButton>
      </div>
    </template>
  </MoleculeDrawer>
</template>

<style scoped>
.mini-cart__shipping {
  padding: var(--space-3) 0;
  font-size: var(--fs-xs);
  border-bottom: 1px solid var(--color-border);
}
.mini-cart__shipping p {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin: 0 0 var(--space-2);
}
.mini-cart__bar {
  display: block;
  height: 4px;
  background: var(--color-bg-soft);
}
.mini-cart__bar span {
  display: block;
  height: 100%;
  background: var(--color-success);
  transition: width 0.3s;
}
.mini-cart__totals {
  margin: 0 0 var(--space-3);
  font-size: var(--fs-sm);
}
.mini-cart__totals div {
  display: flex;
  justify-content: space-between;
  padding: 2px 0;
}
.mini-cart__totals dd {
  margin: 0;
}
.mini-cart__discount {
  color: var(--color-sale);
}
.mini-cart__grand {
  font-weight: 700;
  font-size: var(--fs-md);
}
.mini-cart__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
}
</style>
