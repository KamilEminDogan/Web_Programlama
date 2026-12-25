<script setup lang="ts">
// CSR · auth layout, girişli kullanıcı guest middleware'i ile yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
usePageSeo('Üye Ol', 'Yeni hesap oluşturun.')
const route = useRoute()
const done = () => navigateTo(safeRedirect(route.query.redirect), { replace: true })
</script>

<template>
  <div>
    <h1 class="visually-hidden">Hesap oluşturun</h1>
    <OrganismRegisterForm @success="done" />
  </div>
</template>
