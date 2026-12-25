<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('İşlem Rehberi', 'Ürün bulmaktan siparişe kadar adım adım alışveriş.')
const steps = [
  { title: 'Ürünü bulun', text: 'Arama kutusuna yazın ya da kategoriye girip beden, renk ve fiyata göre filtreleyin.' },
  { title: 'Renk ve beden seçin', text: 'Ürün sayfasında renginizi ve bedeninizi seçip Sepete Ekle düğmesine basın. Emin değilseniz beden tablosuna bakın.' },
  { title: 'Sepetinizi kontrol edin', text: 'Adetleri değiştirebilir, ürünleri çıkarabilir ve kargo dahil toplamı görebilirsiniz.' },
  { title: 'Giriş yapın', text: 'Ödemeye geçerken giriş penceresi açılır. Misafir sepetiniz hesabınıza taşınır.' },
  { title: 'Adres, kargo ve ödeme', text: 'Adresinizi seçin, teslimat yöntemini belirleyin ve ödeme türünü seçip siparişi onaylayın.' },
  { title: 'Siparişinizi izleyin', text: 'Sipariş numaranız onay ekranında çıkar, detaylar Siparişlerim sayfasında kalır.' },
]
</script>

<template>
  <div>
    <h1>İşlem Rehberi</h1>
    <p>İlk siparişinizi altı adımda tamamlayın.</p>
    <ol class="guide">
      <li v-for="s in steps" :key="s.title"><h2>{{ s.title }}</h2><p>{{ s.text }}</p></li>
    </ol>
  </div>
</template>

<style scoped>
.guide {
  padding-left: var(--space-6);
}
.guide li::marker {
  color: var(--color-sale);
  font-family: var(--font-display);
  font-size: var(--fs-xl);
  font-weight: 800;
}
.guide p {
  margin: 0;
}
</style>
