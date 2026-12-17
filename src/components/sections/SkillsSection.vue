<script setup lang="ts">
import SectionLayout from './SectionLayout.vue'
import { skillGroups } from '@/data/profile'
</script>

<template>
  <SectionLayout id="competences" title="Compétences">
    <div class="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="group in skillGroups" :key="group.name">
        <h3 class="border-b border-line pb-2 font-bold">{{ group.name }}</h3>
        <ul class="mt-3 space-y-1.5">
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </SectionLayout>
</template>
