<script setup lang="ts">
import astroIcon from '@/assets/images/skills/astro.svg'
import claudeCodeIcon from '@/assets/images/skills/claude-code.svg'
import dockerIcon from '@/assets/images/skills/docker.svg'
import figmaIcon from '@/assets/images/skills/figma.svg'
import gulpIcon from '@/assets/images/skills/gulp.svg'
import javascriptIcon from '@/assets/images/skills/javascript.svg'
import laravelIcon from '@/assets/images/skills/laravel.svg'
import nuxtIcon from '@/assets/images/skills/nuxt.svg'
import sassIcon from '@/assets/images/skills/sass.svg'
import tailwindIcon from '@/assets/images/skills/tailwind.svg'
import typescriptIcon from '@/assets/images/skills/typescript.svg'
import vueIcon from '@/assets/images/skills/vue.svg'

interface Skill {
  name: string
  icon: string
  width: number
  height: number
  // Width of the item frame in Figma; it sets the spacing in the row
  itemWidth: number
  // Name of the mask layer, for icons that Figma clips with a separate shape
  mask?: 'tailwind' | 'figma'
  // The icon and the label sit 2px inside the item frame
  inset?: boolean
}

const skills: Skill[] = [
  { name: 'Vue', icon: vueIcon, width: 111, height: 96, itemWidth: 111 },
  { name: 'Laravel', icon: laravelIcon, width: 100.247, height: 102.293, itemWidth: 100.247 },
  { name: 'Nuxt', icon: nuxtIcon, width: 111, height: 74, itemWidth: 111 },
  { name: 'JavaScript', icon: javascriptIcon, width: 100, height: 100, itemWidth: 144 },
  { name: 'TypeScript', icon: typescriptIcon, width: 99, height: 99, itemWidth: 132, inset: true },
  { name: 'Sass', icon: sassIcon, width: 132, height: 99, itemWidth: 132 },
  {
    name: 'Tailwind',
    icon: tailwindIcon,
    width: 106,
    height: 63.6,
    itemWidth: 106,
    mask: 'tailwind',
  },
  { name: 'Gulp', icon: gulpIcon, width: 97, height: 97, itemWidth: 97 },
  // { name: 'Astro', icon: astroIcon, width: 70, height: 89, itemWidth: 100 },
  { name: 'Claude Code', icon: claudeCodeIcon, width: 93, height: 93, itemWidth: 160 },
  { name: 'Figma', icon: figmaIcon, width: 53.333, height: 80, itemWidth: 100, mask: 'figma' },
  { name: 'Docker', icon: dockerIcon, width: 96, height: 96, itemWidth: 96 },
]
</script>

<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="container skills__container">
      <h2 id="skills-title" class="skills__title">I'm good at this</h2>

      <ul class="skills__list">
        <li
          v-for="skill in skills"
          :key="skill.name"
          :class="['skills__item', { 'skills__item--inset': skill.inset }]"
          :style="{ minWidth: `${skill.itemWidth}px` }"
        >
          <span :class="['skills__icon', skill.mask && `skills__icon--${skill.mask}`]">
            <img :src="skill.icon" :width="skill.width" :height="skill.height" alt="" />
          </span>
          <span class="skills__name">{{ skill.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/SkillsSection.sass"></style>
