<script setup lang="ts">
const { logout } = useAuth()

const links = [
  { label: 'Profilim', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim' },
  { label: 'Favorilerim', to: '/favorilerim' },
  { label: 'Değerlendirmelerim', to: '/hesabim/yorumlarim' },
]
</script>

<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <NuxtLink
      v-for="l in links"
      :key="l.to"
      :to="l.to"
      class="account-nav__link"
      active-class=""
      exact-active-class="account-nav__link--active"
    >
      {{ l.label }}
    </NuxtLink>
    <button type="button" class="account-nav__link account-nav__logout" @click="logout">Çıkış Yap</button>
  </nav>
</template>

<style scoped>
.account-nav {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
}
.account-nav__link {
  padding: var(--space-2) var(--space-3);
  white-space: nowrap;
  border-bottom: 2px solid transparent;
}
.account-nav__logout {
  border-width: 0;
  background: none;
  color: var(--color-sale);
  text-align: left;
}
.account-nav__link--active {
  border-color: var(--color-primary);
  font-weight: 600;
}
@media (min-width: 1024px) {
  .account-nav {
    flex-direction: column;
  }
  .account-nav__link {
    border-bottom: 0;
    border-left: 2px solid transparent;
  }
}
</style>
