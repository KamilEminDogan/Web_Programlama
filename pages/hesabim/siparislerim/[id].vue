<script setup lang="ts">
const route = useRoute()
const id = String(route.params.id)
</script>

<template>
  <OrganismPageStub :title="`Sipariş Detayı #${id}`" render="CSR" />
</template>
