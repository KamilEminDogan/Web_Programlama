<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('Kullanım Koşulları', 'Siteyi kullanırken geçerli olan koşullar.')
</script>

<template>
  <div>
    <h1>Kullanım Koşulları</h1>
    <p>Bu site eğitim amaçlıdır. Siteyi kullanarak aşağıdaki koşulları kabul etmiş olursunuz.</p>
    <h2>Siparişler</h2>
    <p>Sitede verilen siparişler simülasyondur. Ücret alınmaz, ürün gönderilmez, fatura düzenlenmez.</p>
    <h2>Hesabınız</h2>
    <p>Hesabınızın şifresini gizli tutmak sizin sorumluluğunuzdadır. Başka sitelerde kullandığınız bir şifreyi burada kullanmayın.</p>
    <h2>Yorumlar</h2>
    <p>Hakaret, kişisel bilgi veya reklam içeren yorumlar kaldırılabilir. Yorumunuzu istediğiniz zaman hesabınızdan silebilirsiniz.</p>
    <h2>Fiyat ve stok</h2>
    <p>Fiyatlar, stok adetleri ve kampanyalar örnek veridir.</p>
  </div>
</template>
