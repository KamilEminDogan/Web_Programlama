<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Üye Ol', description: 'Yeni hesap oluşturun.' })
</script>

<template>
  <OrganismPageStub title="Üye Ol" render="CSR">
    <p>Zaten üye misiniz? <NuxtLink to="/giris">Giriş yap</NuxtLink></p>
  </OrganismPageStub>
</template>
