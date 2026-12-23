<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Şifremi Unuttum', robots: 'noindex' })
</script>

<template>
  <OrganismPageStub title="Şifremi Unuttum" render="CSR" note="Firebase sendPasswordResetEmail" />
</template>
