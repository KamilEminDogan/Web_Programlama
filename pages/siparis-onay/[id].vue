<script setup lang="ts">
// CSR · Dinamik rota: sipariş tamamlandı ekranı
definePageMeta({ middleware: ['auth'] })
const route = useRoute()
const id = String(route.params.id)
useSeoMeta({ title: 'Siparişiniz alındı', robots: 'noindex' })
</script>

<template>
  <OrganismPageStub :title="`Siparişiniz alındı (#${id})`" render="CSR" />
</template>
