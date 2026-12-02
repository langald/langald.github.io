<script setup lang="ts">
import { RouterLink } from 'vue-router'

// Each href is the id of a section on the home page
const links = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contacts', href: '#contacts' },
]
</script>

<template>
  <header class="site-header">
    <RouterLink class="site-header__logo" to="/" aria-label="LA, home page">LA</RouterLink>

    <nav class="site-header__nav" aria-label="Main">
      <ul class="site-header__links">
        <li v-for="link in links" :key="link.href">
          <a class="site-header__link" :href="link.href">{{ link.label }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/SiteHeader.sass"></style>
