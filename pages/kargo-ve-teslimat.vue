<script setup lang="ts">
import { FREE_SHIPPING_LIMIT, SHIPPING_FEE } from '~/stores/cart'

// SSG · build sırasında statik HTML olarak üretilir
definePageMeta({ layout: 'info' })
usePageSeo('Kargo ve Teslimat', 'Teslimat seçenekleri, süreler ve kargo ücretleri.')
</script>

<template>
  <div>
    <h1>Kargo ve Teslimat</h1>
    <p>Teslimat yöntemini ödeme sırasında seçersiniz.</p>
    <h2>Teslimat seçenekleri</h2>
    <ul>
      <li v-for="o in SHIPPING_OPTIONS" :key="o.value">
        <strong>{{ o.label }}:</strong> {{ o.description }}.
        {{ o.fee === null ? `${formatPrice(SHIPPING_FEE)}, ${FREE_SHIPPING_LIMIT} TL ve üzeri siparişlerde ücretsiz.` : o.fee ? `${formatPrice(o.fee)}.` : 'Ücretsiz.' }}
      </li>
    </ul>
    <h2>Siparişimi nasıl takip ederim?</h2>
    <p>Hesabınızdaki <NuxtLink to="/hesabim/siparislerim"><u>Siparişlerim</u></NuxtLink> sayfasında her siparişin durumunu ve içeriğini görebilirsiniz.</p>
    <h2>Paket hasarlı gelirse</h2>
    <p>Paketi teslim almadan önce kontrol edin. Hasar varsa kuryeye tutanak tutturun ve bize <NuxtLink to="/iletisim"><u>iletişim formundan</u></NuxtLink> yazın.</p>
  </div>
</template>
