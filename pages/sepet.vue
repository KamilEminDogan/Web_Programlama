<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

// CSR · Sepet (kullanıcıya özel, SEO gerekmez)
const cart = useCartStore()
useSeoMeta({ title: 'Sepetim', robots: 'noindex' })
</script>

<template>
  <OrganismPageStub title="Sepetim" render="CSR">
    <p v-if="cart.isEmpty">Sepetinizde ürün bulunmamaktadır.</p>
    <p v-else>{{ cart.totals.itemCount }} ürün · Toplam {{ formatPrice(cart.totals.total) }}</p>
  </OrganismPageStub>
</template>
