<script setup lang="ts">
import SectionLayout from './SectionLayout.vue'
import photo from '@/assets/moi.jpg'
import { education, languages, person } from '@/data/profile'
</script>

<template>
  <SectionLayout id="profil" title="Profil">
    <template #aside>
      <img
        :src="photo"
        :alt="`Portrait de ${person.firstName} ${person.lastName}, assis à son bureau`"
        width="899"
        height="1380"
        loading="lazy"
        class="mt-8 aspect-[4/5] w-full max-w-[18rem] rounded-[10px] object-cover object-[50%_20%]"
      />
    </template>

    <p class="max-w-[38rem] text-[1.2rem] leading-relaxed">
      {{ person.summary }}
    </p>

    <dl class="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div class="sm:col-span-2">
        <dt class="font-bold">Formation</dt>
        <dd class="mt-2">
          <ul class="space-y-3">
            <li v-for="item in education" :key="item.degree" class="flex flex-wrap gap-x-4">
              <span class="w-28 shrink-0 text-muted tabular-nums">{{ item.period }}</span>
              <span class="min-w-0 flex-1">
                {{ item.degree }}
                <span class="block text-muted">{{ item.school }}</span>
              </span>
            </li>
          </ul>
        </dd>
      </div>
      <div>
        <dt class="font-bold">Langues</dt>
        <dd class="mt-2">
          <ul>
            <li v-for="lang in languages" :key="lang">{{ lang }}</li>
          </ul>
        </dd>
      </div>
      <div>
        <dt class="font-bold">Basé à</dt>
        <dd class="mt-2">{{ person.location }}</dd>
      </div>
    </dl>
  </SectionLayout>
</template>
