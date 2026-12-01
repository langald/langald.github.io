<script setup lang="ts">
import heroIllustration from '@/assets/images/hero-illustration.svg'
</script>

<template>
  <section class="section hero" aria-labelledby="hero-title">
    <div class="container hero__container">
      <div class="hero__text">
        <h1 id="hero-title" class="hero__title">
          <span class="hero__intro">My name is </span>
          <span class="hero__name">Larissa Angald</span>
        </h1>
        <p class="hero__about">I'm a Fullstack Web Developer from Almaty</p>
      </div>

      <img class="hero__image" :src="heroIllustration" width="742" height="742" alt="" />
    </div>
  </section>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/HeroSection.sass"></style>
