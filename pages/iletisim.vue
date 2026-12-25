<script setup lang="ts">
// SSG · sayfa statiktir, form tarayıcıda çalışır
definePageMeta({ layout: 'info' })
usePageSeo('İletişim', 'Sorularınız için iletişim formu ve mağaza bilgileri.')
</script>

<template>
  <div>
    <h1>İletişim</h1>
    <p>Siparişiniz veya ürünlerimiz hakkında bize yazın. Yüz yüze görüşmek isterseniz <NuxtLink to="/magazalar"><u>mağazalarımızın</u></NuxtLink> adres ve saatlerine bakın.</p>
    <OrganismContactForm />
  </div>
</template>
