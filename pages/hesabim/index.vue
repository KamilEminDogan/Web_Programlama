<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

// CSR · Profil bilgileri
useSeoMeta({ title: 'Profilim', robots: 'noindex' })
const auth = useAuthStore()
</script>

<template>
  <section>
    <h1>Merhaba{{ auth.profile ? `, ${auth.profile.firstName}` : '' }}</h1>
    <OrganismProfileForm />
  </section>
</template>
