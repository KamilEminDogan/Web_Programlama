<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('Gizlilik ve KVKK', 'Hangi verileri neden sakladığımız ve haklarınız.')
</script>

<template>
  <div>
    <h1>Gizlilik ve KVKK</h1>
    <p>Bu metin, öğrenci projesinin gerçekten sakladığı verileri açıklar.</p>
    <h2>Hangi verileri saklıyoruz?</h2>
    <ul>
      <li><strong>Hesap:</strong> e-posta, ad, soyad ve isterseniz telefon ile cinsiyet.</li>
      <li><strong>Alışveriş:</strong> sepetiniz, favorileriniz, adresleriniz ve siparişleriniz.</li>
      <li><strong>Yorumlar:</strong> adınız, soyadınızın baş harfi, puanınız ve yorumunuz. Yorumlar herkese açıktır.</li>
    </ul>
    <h2>Neyi saklamıyoruz?</h2>
    <p>Ödeme adımındaki kart alanları yalnızca tarayıcınızda kontrol edilir; kaydedilmez ve hiçbir yere gönderilmez. Şifrenizi biz görmeyiz, Firebase Authentication yönetir.</p>
    <h2>Veriler nerede durur?</h2>
    <p>Hesap ve alışveriş verileri Google Firebase üzerinde saklanır. Güvenlik kuralları gereği her kullanıcı yalnızca kendi verisine erişir. Misafir sepeti ve favorileri tarayıcınızda tutulur.</p>
    <h2>Haklarınız</h2>
    <p>Adreslerinizi, favorilerinizi ve yorumlarınızı hesabınızdan silebilirsiniz. Hesabınızın tamamen silinmesi için <NuxtLink to="/iletisim"><u>iletişim sayfasına</u></NuxtLink> bakın.</p>
  </div>
</template>
