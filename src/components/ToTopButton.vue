<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const isVisible = ref(false)
let observer: IntersectionObserver | undefined

// The button appears once the hero section is scrolled out of the viewport (upwards)
onMounted(() => {
  const hero = document.querySelector('.hero')
  if (!hero) return

  observer = new IntersectionObserver(([entry]) => {
    if (!entry) return
    isVisible.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
  })
  observer.observe(hero)
})

onBeforeUnmount(() => observer?.disconnect())

// Smooth scrolling comes from `scroll-behavior` in global.sass, which respects reduced motion
function scrollToTop() {
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <Transition name="to-top">
    <button v-if="isVisible" class="to-top" type="button" @click="scrollToTop">
      <span class="to-top__label">back to top</span>
      <span class="to-top__arrow" aria-hidden="true"></span>
    </button>
  </Transition>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/ToTopButton.sass"></style>
