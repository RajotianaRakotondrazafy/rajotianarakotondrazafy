<script setup lang="ts">
import { Download } from 'lucide-vue-next'
import MigrationDiff from '@/components/MigrationDiff.vue'
import { person } from '@/data/profile'
</script>

<template>
  <section
    id="top"
    aria-labelledby="hero-title"
    class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pt-14 pb-20 sm:px-6 md:pt-20 lg:grid-cols-12 lg:pb-28"
  >
    <div class="lg:col-span-6">
      <h1
        id="hero-title"
        class="text-[clamp(2.4rem,6.2vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.03em]"
      >
        {{ person.firstName }}<br />{{ person.lastName }}
      </h1>
      <p class="mt-6 text-[1.35rem] leading-snug font-medium">
        {{ person.role }}, spécialisé en backend PHP.
      </p>
      <p class="mt-4 max-w-[34rem] text-muted">
        Je fais évoluer des plateformes métier, du code legacy jusqu’aux architectures modernes :
        migration vers Symfony, API REST, génération automatisée de documents.
      </p>

      <div class="mt-9 flex flex-wrap gap-3">
        <a
          :href="person.cvUrl"
          download
          class="inline-flex items-center gap-2 rounded-lg bg-indigo px-5 py-3 font-medium text-on-indigo transition-opacity hover:opacity-90"
        >
          <Download :size="18" aria-hidden="true" />
          Télécharger mon CV
        </a>
        <a
          href="#contact"
          class="inline-flex items-center rounded-lg border border-line px-5 py-3 font-medium text-ink transition-colors hover:border-ink"
        >
          Me contacter
        </a>
      </div>
    </div>

    <div class="min-w-0 lg:col-span-6">
      <MigrationDiff />
    </div>
  </section>
</template>
