<script setup lang="ts">
import { onMounted, ref } from 'vue'

const textSamples = [
  { className: 'h1', label: 'H1 Header 1' },
  { className: 'h2', label: 'H2 Header 2' },
  { className: 'h3', label: 'H3 Header 3' },
  { className: 'h4', label: 'H4 Header 4' },
  { className: 'h5', label: 'H5 Header 5' },
  { className: 'h6', label: 'H6 Header 6' },
  { className: 'text-lg', label: 'p Text Large' },
  { className: 'text', label: 'p Text' },
]

// One array per row of swatches; items are CSS custom property names from the design system
const colorRows = [
  { name: 'Background colors', tokens: ['background', 'background3', 'background2'] },
  { name: 'Primary color', tokens: ['primary'] },
  { name: 'Secondary color', tokens: ['secondary'] },
  { name: 'Accent colors', tokens: ['accent', 'accent2'] },
]

const hexByToken = ref<Record<string, string>>({})

// The labels are read from the CSS variables, so color values live only in the design system
onMounted(() => {
  const styles = getComputedStyle(document.documentElement)

  hexByToken.value = Object.fromEntries(
    colorRows
      .flatMap((row) => row.tokens)
      .map((token) => [
        token,
        styles.getPropertyValue(`--${token}`).trim().replace('#', '').toUpperCase(),
      ]),
  )
})
</script>

<template>
  <main class="ui-kit">
    <h1 class="ui-kit__title ui-kit__page-title">UI Kit</h1>

    <div class="ui-kit__columns">
      <section class="ui-kit__typography" aria-labelledby="ui-kit-typography">
        <h2 id="ui-kit-typography" class="ui-kit__title">Typography</h2>
        <p
          v-for="sample in textSamples"
          :key="sample.className"
          :class="['ui-kit__sample', sample.className]"
        >
          {{ sample.label }}
        </p>
      </section>

      <section class="ui-kit__colors" aria-labelledby="ui-kit-colors">
        <h2 id="ui-kit-colors" class="ui-kit__title">Colors</h2>
        <div class="ui-kit__palette">
          <ul v-for="row in colorRows" :key="row.name" class="ui-kit__row" :aria-label="row.name">
            <li
              v-for="token in row.tokens"
              :key="token"
              :class="['ui-kit__swatch', { 'ui-kit__swatch--dark': token === 'primary' }]"
              :style="{ backgroundColor: `var(--${token})` }"
            >
              {{ hexByToken[token] }}
            </li>
          </ul>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/UiKitView.sass"></style>
