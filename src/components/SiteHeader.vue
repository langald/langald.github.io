<script setup lang="ts">
import { RouterLink } from 'vue-router'

// Placeholders until the sections they will lead to exist
const links = ['Link1', 'Link2', 'Link3']
</script>

<template>
  <header class="site-header">
    <RouterLink class="site-header__logo" to="/" aria-label="LA, home page">LA</RouterLink>

    <nav aria-label="Main">
      <ul class="site-header__links">
        <li v-for="link in links" :key="link">
          <a class="site-header__link" href="#" @click.prevent>{{ link }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/SiteHeader.sass"></style>
