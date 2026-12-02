<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ToTopButton from '@/components/ToTopButton.vue'
import WorksSection from '@/components/WorksSection.vue'
</script>

<template>
  <SiteHeader />

  <main>
    <HeroSection />
    <SkillsSection />
    <WorksSection />
  </main>

  <SiteFooter />
  <ToTopButton />
</template>
