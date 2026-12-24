<script setup lang="ts">
// CSR · auth layout, girişli kullanıcı guest middleware'i ile yönlendirilir
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Şifremi Unuttum', robots: 'noindex' })

</script>

<template>
  <div>
    <h1>Şifrenizi yenileyin</h1>
    <OrganismPasswordResetForm />
    <p><NuxtLink to="/giris"><u>Girişe dön</u></NuxtLink></p>
  </div>
</template>
