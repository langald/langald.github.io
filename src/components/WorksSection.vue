<script setup lang="ts">
import goGuideImage from '@/assets/images/works/go-guide.jpg'
import parkingMeterImage from '@/assets/images/works/parking-meter.jpg'

interface Work {
  id: number
  title: string
  image: string
  tags: string[]
  year: number
}

// Placeholder content from the design: the real works and images will replace it
const placeholder = {
  title: 'Development of the client-side part for the Parking Meter project',
  tags: ['Vue', 'Sass'],
  year: 2021,
}

const works: Work[] = [
  { ...placeholder, id: 1, image: parkingMeterImage },
  { ...placeholder, id: 2, image: goGuideImage },
  { ...placeholder, id: 3, image: parkingMeterImage },
  { ...placeholder, id: 4, image: goGuideImage },
  { ...placeholder, id: 5, image: parkingMeterImage },
]
</script>

<template>
  <section id="projects" class="section works" aria-labelledby="works-title">
    <div class="container works__container">
      <h2 id="works-title" class="works__title">My works</h2>

      <ul class="works__list">
        <li v-for="work in works" :key="work.id" class="works__item">
          <!-- A stub until the works have their own pages -->
          <a class="works__card" href="#" @click.prevent>
            <img class="works__image" :src="work.image" width="480" height="376" alt="" />
            <h3 class="works__name">{{ work.title }}</h3>
            <span class="works__meta">
              <span class="works__tags">
                <span v-for="tag in work.tags" :key="tag">{{ tag }}</span>
              </span>
              <span>{{ work.year }}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/WorksSection.sass"></style>
