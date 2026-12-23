<!-- Sade şablon: giriş, kayıt, şifre sıfırlama. Yalnızca logo ve ortalanmış içerik alanı. -->
<template>
  <div class="layout-auth">
    <header class="layout-auth__top">
      <AtomLogo />
    </header>
    <main class="layout-auth__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout-auth {
  min-height: 100vh;
  background: var(--color-bg-soft);
}
.layout-auth__top {
  display: flex;
  justify-content: center;
  padding: var(--space-6) 0;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}
.layout-auth__main {
  width: 100%;
  max-width: 440px;
  margin: var(--space-8) auto;
  padding: var(--space-6);
  background: var(--color-bg);
}
</style>
