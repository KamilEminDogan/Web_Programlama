<script setup lang="ts">
// CSR · hesap menüsünde de yer alır, bu yüzden account layout
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })
</script>

<template>
  <OrganismPageStub title="Favorilerim" render="CSR" />
</template>
