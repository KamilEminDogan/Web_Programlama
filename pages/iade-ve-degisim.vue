<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('İade ve Değişim', '30 gün içinde iade ve değişim koşulları.')
</script>

<template>
  <div>
    <h1>İade ve Değişim</h1>
    <p>Ürünü teslim aldığınız günden itibaren 30 gün içinde iade edebilir veya değiştirebilirsiniz.</p>
    <h2>İade koşulları</h2>
    <ul>
      <li>Ürün giyilmemiş, yıkanmamış ve etiketi üzerinde olmalıdır.</li>
      <li>Bebek body ve tulumları hijyen nedeniyle yalnızca ambalajı açılmamışsa iade alınır.</li>
      <li>Kampanyalı ürünler de aynı koşullarla iade edilir.</li>
    </ul>
    <h2>Nasıl iade ederim?</h2>
    <ol>
      <li>Ürünü ve sipariş numaranızı içeren notu paketleyin.</li>
      <li>Kargoya verin ya da size en yakın <NuxtLink to="/magazalar"><u>mağazamıza</u></NuxtLink> bırakın.</li>
      <li>Ürün bize ulaştıktan sonra ödemeniz 14 gün içinde aynı yöntemle geri yapılır.</li>
    </ol>
    <h2>Değişim</h2>
    <p>Beden veya renk değişimini mağazalarımızda stok durumuna göre hemen yapabilirsiniz.</p>
  </div>
</template>
