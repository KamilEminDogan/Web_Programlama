<script setup lang="ts">
const { brand } = useAppConfig()
useSeoMeta({
  ogSiteName: brand.name,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <!-- Pencere body'ye taşınır (Teleport); sunucuda çizilmezse hidrasyon sırası bozulmaz -->
  <ClientOnly><OrganismLoginModal /></ClientOnly>
  <OrganismToastStack />
</template>
