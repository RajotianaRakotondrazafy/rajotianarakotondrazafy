<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Check, Download } from 'lucide-vue-next'
import SectionLayout from './SectionLayout.vue'
import ContactForm from '@/components/ContactForm.vue'
import { person, socialLinks } from '@/data/profile'

const copied = ref(false)
const copyError = ref(false)

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(person.email)
    copied.value = true
    copyError.value = false
    window.setTimeout(() => (copied.value = false), 2500)
  } catch {
    copyError.value = true
  }
}
</script>

<template>
  <SectionLayout id="contact" title="Me contacter">
    <template #aside>
      <p class="mt-3 max-w-[20rem] text-muted">
        Pour un poste, une mission ou une question sur un projet.
      </p>
    </template>

    <ContactForm />

    <h3 class="mt-16 border-t border-line pt-10 text-[1.25rem] font-bold">Ou directement</h3>
    <dl class="mt-6 space-y-8">
      <div>
        <dt class="text-muted">Email</dt>
        <dd class="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            :href="`mailto:${person.email}`"
            class="text-[clamp(1.05rem,2.6vw,1.6rem)] font-medium break-all text-indigo underline decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            {{ person.email }}
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-[0.9rem] text-muted transition-colors hover:text-ink"
            @click="copyEmail"
          >
            <Check v-if="copied" :size="16" aria-hidden="true" />
            <Copy v-else :size="16" aria-hidden="true" />
            {{ copied ? 'Adresse copiée' : 'Copier l’adresse' }}
          </button>
          <span class="sr-only" aria-live="polite">{{ copied ? 'Adresse copiée' : '' }}</span>
        </dd>
        <dd v-if="copyError" class="mt-2 text-[0.9rem] text-ochre">
          La copie automatique n’est pas disponible ici. Sélectionnez l’adresse pour la copier.
        </dd>
      </div>

      <div>
        <dt class="text-muted">Téléphone</dt>
        <dd class="mt-1">
          <a
            :href="person.phoneHref"
            class="text-[1.25rem] font-medium tabular-nums underline decoration-line decoration-1 underline-offset-[6px] hover:decoration-ink"
          >
            {{ person.phone }}
          </a>
        </dd>
      </div>

      <div v-if="socialLinks.length">
        <dt class="text-muted">Ailleurs</dt>
        <dd class="mt-1 flex flex-wrap gap-x-6">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.url"
            target="_blank"
            rel="noopener"
            class="font-medium underline decoration-line underline-offset-[6px] hover:decoration-ink"
          >
            {{ link.label }}
          </a>
        </dd>
      </div>

      <div>
        <dt class="text-muted">CV</dt>
        <dd class="mt-1">
          <a
            :href="person.cvUrl"
            download
            class="inline-flex items-center gap-2 font-medium underline decoration-line underline-offset-[6px] hover:decoration-ink"
          >
            <Download :size="17" aria-hidden="true" />
            Télécharger mon CV (PDF)
          </a>
        </dd>
      </div>
    </dl>
  </SectionLayout>
</template>
