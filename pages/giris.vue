<script setup lang="ts">
// CSR · auth layout, girişli kullanıcı guest middleware'i ile yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
usePageSeo('Giriş Yap', 'Hesabınıza giriş yapın.')
const route = useRoute()
const done = () => navigateTo(safeRedirect(route.query.redirect), { replace: true })
</script>

<template>
  <div>
    <h1 class="visually-hidden">Tekrar hoş geldiniz</h1>
    <OrganismLoginForm @success="done" />
  </div>
</template>
