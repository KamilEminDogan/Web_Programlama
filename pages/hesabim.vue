<script setup lang="ts">
// CSR · İç içe rota ebeveyni: /hesabim, /hesabim/siparislerim, /hesabim/siparislerim/:id ...
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ title: 'Hesabım', robots: 'noindex' })
</script>

<template>
  <NuxtPage />
</template>
