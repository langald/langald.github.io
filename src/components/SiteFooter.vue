<script setup lang="ts">
const contacts = [
  { name: 'Telegram', icon: 'telegram', href: 'https://t.me/Larissa_Angald' },
  { name: 'Email', icon: 'email', href: 'mailto:larisaangald@gmail.com' },
]
</script>

<template>
  <footer id="contacts" class="section site-footer">
    <div class="container site-footer__container">
      <ul class="site-footer__contacts">
        <li v-for="contact in contacts" :key="contact.name">
          <a
            class="site-footer__link"
            :href="contact.href"
            :aria-label="contact.name"
            target="_blank"
          >
            <span :class="['site-footer__icon', `site-footer__icon--${contact.icon}`]"></span>
          </a>
        </li>
      </ul>

      <p class="site-footer__copyright">© 2026 Larissa Angald. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped lang="sass" src="@/assets/styles/partials/SiteFooter.sass"></style>
