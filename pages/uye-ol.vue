<script setup lang="ts">
// CSR · auth layout, girişli kullanıcı guest middleware'i ile yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Üye Ol', description: 'Yeni hesap oluşturun.' })
const route = useRoute()
const done = () => navigateTo(safeRedirect(route.query.redirect), { replace: true })
</script>

<template>
  <div>
    <h1>Hesap oluşturun</h1>
    <OrganismRegisterForm @success="done" />
    <p>Zaten üye misiniz? <NuxtLink :to="{ path: '/giris', query: route.query }"><u>Giriş yapın</u></NuxtLink></p>
  </div>
</template>
