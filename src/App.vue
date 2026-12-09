<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink class="brand" to="/" aria-label="Študentská kuchárka – domov">
          <span class="brand-mark" aria-hidden="true">ŠK</span>
          <span class="brand-name">študentská<span>kuchárka</span></span>
        </RouterLink>

        <nav class="main-nav" aria-label="Hlavná navigácia">
          <RouterLink to="/">Domov</RouterLink>
          <RouterLink to="/recepty">Recepty</RouterLink>
          <RouterLink to="/oblubene">Obľúbené</RouterLink>
        </nav>

        <RouterLink class="nav-cta" to="/pridat">
          <span aria-hidden="true">+</span>
          Pridať recept
        </RouterLink>
      </div>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="site-footer">
      <RouterLink class="footer-brand" to="/">Študentská kuchárka</RouterLink>
      <p>Jednoduché jedlo, ktoré nezaťaží študentský rozpočet.</p>
    </footer>
  </div>
</template>
