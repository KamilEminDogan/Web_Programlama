<script setup lang="ts">
// CSR · auth layout, girişliyse yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Giriş Yap', description: 'Hesabınıza giriş yapın.' })
</script>

<template>
  <OrganismPageStub title="Giriş Yap" render="CSR">
    <p>Hesabınız yok mu? <NuxtLink to="/uye-ol">Üye ol</NuxtLink></p>
    <p><NuxtLink to="/sifremi-unuttum">Şifremi unuttum</NuxtLink></p>
  </OrganismPageStub>
</template>
