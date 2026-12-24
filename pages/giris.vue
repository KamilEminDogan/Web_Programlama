<script setup lang="ts">
// CSR · auth layout, girişli kullanıcı guest middleware'i ile yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Giriş Yap', description: 'Hesabınıza giriş yapın.' })
const route = useRoute()
const done = () => navigateTo(safeRedirect(route.query.redirect), { replace: true })
</script>

<template>
  <div>
    <h1>Tekrar hoş geldiniz</h1>
    <OrganismLoginForm @success="done" />
    <p>Hesabınız yok mu? <NuxtLink :to="{ path: '/uye-ol', query: route.query }"><u>Üye olun</u></NuxtLink></p>
  </div>
</template>
