<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('Sıkça Sorulan Sorular', 'Sipariş, kargo, iade ve ödeme hakkında sık sorulan sorular.')
const questions = [
  { q: 'Üye olmadan alışveriş yapabilir miyim?', a: 'Üye olmadan ürünleri gezebilir, sepetinizi ve favorilerinizi doldurabilirsiniz. Siparişi tamamlamak için giriş yapmanız gerekir.' },
  { q: 'Kargo ücreti ne kadar?', a: '750 TL ve üzeri siparişlerde standart kargo ücretsizdir. Altındaki siparişlerde ücret sepette görünür.' },
  { q: 'Hangi ödeme yöntemlerini kullanabilirim?', a: 'Kart veya kapıda ödeme seçebilirsiniz. Bu projede ödeme simülasyondur, gerçek tahsilat yapılmaz.' },
  { q: 'Kart bilgilerim saklanıyor mu?', a: 'Hayır. Kart alanları yalnızca tarayıcınızda kontrol edilir, kaydedilmez.' },
  { q: 'Bedenimi nasıl seçerim?', a: 'Ürün sayfasındaki Beden Tablosu bağlantısında santimetre cinsinden ölçüler var. İki beden arasında kaldıysanız büyük olanı seçin.' },
  { q: 'Siparişimi iade edebilir miyim?', a: 'Teslim aldıktan sonra 30 gün içinde kargoyla ya da mağazadan iade edebilirsiniz.' },
  { q: 'Şifremi unuttum, ne yapmalıyım?', a: 'Giriş ekranındaki Şifremi unuttum bağlantısından e-posta adresinizi yazın, size sıfırlama bağlantısı gönderilir.' },
  { q: 'Yorumumu silebilir miyim?', a: 'Hesabınızdaki Yorumlarım sayfasından silebilirsiniz.' },
]
</script>

<template>
  <div>
    <h1>Sıkça Sorulan Sorular</h1>
    <MoleculeAccordion v-for="(item, i) in questions" :key="item.q" :title="item.q" :open="i === 0">{{ item.a }}</MoleculeAccordion>
    <p>Aradığınızı bulamadınız mı? <NuxtLink to="/iletisim"><u>Bize yazın</u></NuxtLink>.</p>
  </div>
</template>
