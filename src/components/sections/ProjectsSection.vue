<script setup lang="ts">
import SectionLayout from './SectionLayout.vue'
import ProjectGallery from '@/components/ProjectGallery.vue'
import { projects } from '@/data/profile'
import { screenshotsOf } from '@/data/screenshots'

const items = projects.map((project) => ({ project, shots: screenshotsOf(project) }))
</script>

<template>
  <SectionLayout id="projets" title="Projets">
    <template #aside>
      <p class="mt-3 max-w-[20rem] text-muted">Du plus récent au plus ancien.</p>
    </template>

    <ol class="space-y-0">
      <li
        v-for="{ project, shots } in items"
        :key="project.slug"
        class="border-b border-line py-10 first:pt-0 last:border-b-0 last:pb-0"
      >
        <article :aria-labelledby="`p-${project.slug}`">
          <p class="text-[0.94rem] text-muted">
            <span>{{ project.period }}</span>
            <template v-if="project.context">, {{ project.context }}</template>
          </p>
          <h3
            :id="`p-${project.slug}`"
            class="mt-1 text-[1.5rem] leading-snug font-bold tracking-tight"
          >
            {{ project.title }}
          </h3>
          <p class="mt-3 max-w-[40rem] text-muted">{{ project.summary }}</p>

          <!-- Après le titre et le résumé, avant le détail des contributions -->
          <ProjectGallery v-if="shots.length" :shots="shots" :title="project.title" class="mt-6" />

          <dl class="mt-6 max-w-[40rem] space-y-3">
            <div
              v-for="item in project.contributions"
              :key="item.label"
              class="grid gap-x-6 sm:grid-cols-[9.5rem_1fr]"
            >
              <dt class="font-medium">{{ item.label }}</dt>
              <dd>{{ item.text }}</dd>
            </div>
          </dl>

          <ul class="mt-6 flex flex-wrap gap-2" :aria-label="`Technologies de ${project.title}`">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="rounded-full border border-line px-3 py-0.5 text-[0.85rem] text-muted"
            >
              {{ tech }}
            </li>
          </ul>
        </article>
      </li>
    </ol>
  </SectionLayout>
</template>
