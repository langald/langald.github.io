<script setup lang="ts">
import inventexImage from '@/assets/images/works/inventex.jpg'
import goGuideImage from '@/assets/images/works/go-guide.jpg'
import parkingMeterImage from '@/assets/images/works/parking-meter.jpg'
import nextEcoEnergyImage from '@/assets/images/works/nextEcoEnergy.jpg'
import rnaImage from '@/assets/images/works/rna.jpg'
import vanImage from '@/assets/images/works/van.jpg'
import spectechnikaImage from '@/assets/images/works/spectechnika.jpg'
import megapolisCarImage from '@/assets/images/works/megapolis-car.jpg'
import tourboxImage from '@/assets/images/works/tb.jpg'
import goldnetImage from '@/assets/images/works/goldnet.jpg'
import accordPitchDohaImage from '@/assets/images/works/adp.jpg'
import getRussianVisaImage from '@/assets/images/works/grv.jpg'
import kaspiInsuranceImage from '@/assets/images/works/aiig.png'
import esentaiGourmetImage from '@/assets/images/works/eg.jpg'
import skGrantImage from '@/assets/images/works/sk.jpg'
import kopilkaImage from '@/assets/images/works/kopilka.jpg'

interface Work {
  id: number
  title: string
  image: string
  tags: string[]
  year: number | string
}

const fullStackTags = ['Laravel', 'PHP', 'Backpack']
const fullStackTitle = 'Development of the server-side, client-side, admin panel parts for the'

const works: Work[] = [
  {
    id: 0,
    title:
      'Development of the server-side, admin panel, client-side parts for the Inventex ERP project',
    tags: ['Laravel', 'Vue', 'TypeScript', 'Sass', 'Rest API'],
    year: '2023 - 2026',
    image: inventexImage,
  },
  {
    id: 1,
    title: 'Development of the client-side part for the Go&Guide project',
    tags: ['Vue', 'Sass', 'Rest API'],
    year: 2022,
    image: goGuideImage,
  },
  {
    id: 2,
    title: 'Development of the client-side part for the Parking Meter project',
    tags: ['Vue', 'Sass', 'Rest API'],
    year: 2021,
    image: parkingMeterImage,
  },
  {
    id: 3,
    title: 'Development of the client-side part for the Next Eco Energy project',
    tags: ['Vue', 'Sass'],
    year: 2021,
    image: nextEcoEnergyImage,
  },
  {
    id: 4,
    title: 'Development of the client-side part for the RNA Energy project',
    tags: ['Vue', 'Sass'],
    year: 2021,
    image: rnaImage,
  },
  {
    id: 5,
    title: 'Development of the client-side part for the VAN Energy project',
    tags: ['Vue', 'Sass'],
    year: 2021,
    image: vanImage,
  },
  {
    id: 6,
    title: 'Development of the client-side part for the Spectechnika project',
    tags: ['Gulp', 'JavaScript', 'Sass'],
    year: 2020,
    image: spectechnikaImage,
  },
  {
    id: 7,
    title: `${fullStackTitle} Мегаполис.Автошкола project`,
    tags: [...fullStackTags, 'Vue', 'Vuex', 'Sass'],
    year: 2020,
    image: megapolisCarImage,
  },
  {
    id: 8,
    title: `${fullStackTitle} Tourbox project`,
    tags: [...fullStackTags, 'Vue', 'Vuex', 'Sass'],
    year: 2020,
    image: tourboxImage,
  },
  {
    id: 9,
    title: `${fullStackTitle} Goldnet Market project`,
    tags: [...fullStackTags, 'Vue', 'Vuex', 'Sass'],
    year: 2020,
    image: goldnetImage,
  },
  {
    id: 10,
    title: `${fullStackTitle} Accord Pitch Doha project`,
    tags: [...fullStackTags, 'Gulp', 'Sass'],
    year: 2020,
    image: accordPitchDohaImage,
  },
  {
    id: 11,
    title: `${fullStackTitle} GetRussianVisa project`,
    tags: [...fullStackTags, 'AngularJs'],
    year: 2019,
    image: getRussianVisaImage,
  },
  {
    id: 12,
    title: 'Development of the client-side part for the Kaspi Insurance project',
    tags: ['Nuxt', 'Rest API'],
    year: 2019,
    image: kaspiInsuranceImage,
  },
  {
    id: 13,
    title: 'Website layout for the Esentai Gourmet project',
    tags: ['Html', 'Css', 'JavaScript'],
    year: 2018,
    image: esentaiGourmetImage,
  },
  {
    id: 14,
    title: 'Development of the client-side part for the СК-Грант project',
    tags: ['Vue', 'Rest API'],
    year: 2018,
    image: skGrantImage,
  },
  {
    id: 15,
    title: 'Development of the client-side, admin panel part for the Kopilka project',
    tags: ['JavaScript', 'jQuery', 'Html', 'Css', 'Rest API', 'PHP'],
    year: '2016 - 2018',
    image: kopilkaImage,
  },
]
</script>

<template>
  <section id="projects" class="section works" aria-labelledby="works-title">
    <div class="container works__container">
      <h2 id="works-title" class="works__title">My projects</h2>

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
