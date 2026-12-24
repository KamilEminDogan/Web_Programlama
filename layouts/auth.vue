<!-- Üyelik şablonu: masaüstünde solda üyelik avantajları, sağda form. Mobilde yalnızca form. -->
<template>
  <div class="auth">
    <aside class="auth__side">
      <NuxtLink to="/" class="auth__back"><AtomIcon name="chevron-left" :size="16" /> Mağazaya dön</NuxtLink>
      <div>
        <p class="auth__lead">Dolabınız sizinle gelsin.</p>
        <ul class="auth__list">
          <li><AtomIcon name="heart" /> Favorileriniz her cihazda</li>
          <li><AtomIcon name="bag" /> Sepetiniz kaldığı yerde</li>
          <li><AtomIcon name="truck" /> Siparişleriniz tek ekranda</li>
        </ul>
      </div>
    </aside>
    <main class="auth__main">
      <div class="auth__box">
        <NuxtLink to="/" class="auth__back auth__back--mobile"><AtomIcon name="chevron-left" :size="16" /> Mağazaya dön</NuxtLink>
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.auth {
  min-height: 100vh;
  display: grid;
}
.auth__side {
  display: none;
}
.auth__main {
  display: grid;
  align-items: center;
  padding: var(--space-8) var(--space-4);
}
.auth__back {
  font-size: var(--fs-sm);
}
.auth__box {
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
}
@media (min-width: 1024px) {
  .auth {
    grid-template-columns: 2fr 3fr;
  }
  .auth__side {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: var(--space-12);
    background: var(--color-accent);
    color: var(--color-on-primary);
  }
  .auth__lead {
    margin: 0 0 var(--space-6);
    font-size: var(--fs-2xl);
  }
  .auth__list {
    display: grid;
    gap: var(--space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .auth__back--mobile {
    display: none;
  }
}
</style>
