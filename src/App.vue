<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue'
import { person } from '@/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <a
    href="#main"
    class="sr-only z-50 rounded-md bg-indigo px-4 py-2 text-on-indigo focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
  >
    Aller au contenu
  </a>
  <HeaderComponent />
  <main id="main">
    <router-view />
  </main>
  <footer class="border-t border-line">
    <p class="mx-auto max-w-6xl px-4 py-8 text-[0.9rem] text-muted sm:px-6">
      © {{ year }} {{ person.firstName }} {{ person.lastName }}
    </p>
  </footer>
</template>
