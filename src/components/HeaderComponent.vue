<script setup lang="ts">
import { ref } from 'vue'
import { Menu, Moon, Sun, X } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'
import { person } from '@/data/profile'

const links = [
  { href: '#profil', label: 'Profil' },
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#contact', label: 'Contact' },
]

const { theme, toggle } = useTheme()
const menuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <a href="#top" class="font-bold tracking-tight text-ink" @click="menuOpen = false">
        {{ person.firstName }}
        <span class="font-normal text-muted">{{ person.lastName }}</span>
      </a>

      <div class="flex items-center gap-1">
        <nav aria-label="Sections" class="hidden md:block">
          <ul class="flex gap-1">
            <li v-for="link in links" :key="link.href">
              <a
                :href="link.href"
                class="rounded-md px-3 py-2 text-[0.94rem] text-muted transition-colors hover:text-ink"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          class="grid size-10 place-items-center rounded-md text-muted transition-colors hover:text-ink"
          :aria-label="theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'"
          @click="toggle"
        >
          <Sun v-if="theme === 'dark'" :size="19" aria-hidden="true" />
          <Moon v-else :size="19" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="grid size-10 place-items-center rounded-md text-ink md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="menu-mobile"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="21" aria-hidden="true" />
          <Menu v-else :size="21" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="menu-mobile"
      aria-label="Sections"
      class="border-t border-line px-4 pb-3 md:hidden"
    >
      <ul>
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="block border-b border-line py-3 text-ink last:border-b-0"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
