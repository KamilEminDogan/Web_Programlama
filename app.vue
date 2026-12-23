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
  <OrganismToastStack />
</template>
