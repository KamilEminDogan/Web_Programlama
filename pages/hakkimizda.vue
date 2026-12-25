<script setup lang="ts">
// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('Hakkımızda', 'Lodos, koleksiyonlarına rüzgârların adını veren örnek bir giyim mağazasıdır.')
</script>

<template>
  <div>
    <h1>Hakkımızda</h1>
    <p>Lodos, her havaya göre giyinmeyi kolaylaştırmak için kurgulanmış bir giyim mağazasıdır. Koleksiyonlarımız adını rüzgârlardan alır: Poyraz soğuk günlerin kabanlarını, Meltem hafif elbiseleri, Karayel sağlam denimleri toplar.</p>
    <h2>Nasıl seçiyoruz?</h2>
    <p>Bir parçanın koleksiyona girmesi için üç soruya bakarız: Kumaşı rahat mı, birden fazla parçayla giyilebiliyor mu, birkaç sezon dayanır mı?</p>
    <h2>Bu site hakkında</h2>
    <p>Bu site Web Programlama dersi için hazırlanmış bir öğrenci projesidir. Mağaza, adresler ve ürünler kurgudur; gerçek satış yapılmaz. Fotoğraflar Pexels üzerindeki ücretsiz lisanslı görsellerdir, fotoğrafı olmayan ürünler için çizimler projeye özel hazırlanmıştır.</p>
  </div>
</template>
