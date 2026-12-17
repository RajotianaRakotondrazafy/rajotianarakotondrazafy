<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Paperclip, X } from 'lucide-vue-next'
import { contactForm } from '@/data/profile'

const route = useRoute()
const router = useRouter()

const subject = ref('')
const submitting = ref(false)
const sent = ref(false)
const fileError = ref('')

// Chaque pièce jointe est un <input type="file"> distinct, soumis avec le formulaire.
interface Attachment {
  id: number
  file: File | null
}
const attachments = ref<Attachment[]>([])
const inputs = new Map<number, HTMLInputElement>()
let nextId = 1

const chosen = computed(() =>
  attachments.value.filter((a): a is { id: number; file: File } => a.file !== null),
)
const totalBytes = computed(() => chosen.value.reduce((sum, a) => sum + a.file.size, 0))

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} Ko`
    : `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`

const action = `https://formsubmit.co/${contactForm.formSubmitId}`
const nextUrl = ref('')

onMounted(() => {
  // Retour arrière depuis FormSubmit : la page restaurée ne doit pas rester « en cours d'envoi ».
  window.addEventListener('pageshow', () => (submitting.value = false))
  nextUrl.value = `${window.location.origin}/?envoye=1#contact`
  if (route.query.envoye === '1') {
    sent.value = true
    router.replace({ path: '/', hash: '#contact' })
  }
})

const setInput = (id: number, el: unknown) => {
  if (el instanceof HTMLInputElement) inputs.set(id, el)
  else inputs.delete(id)
}

const addAttachment = async () => {
  fileError.value = ''
  const id = nextId++
  attachments.value.push({ id, file: null })
  await nextTick()
  inputs.get(id)?.click()
}

const removeAttachment = (id: number) => {
  attachments.value = attachments.value.filter((a) => a.id !== id)
  fileError.value = ''
}

const onFileChange = (id: number, event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0] ?? null
  if (!file) return removeAttachment(id)
  const item = attachments.value.find((a) => a.id === id)
  if (item) item.file = file
  if (totalBytes.value > contactForm.maxTotalBytes) {
    removeAttachment(id)
    fileError.value = `« ${file.name} » dépasse la limite : les pièces jointes ne peuvent pas dépasser 10 Mo au total.`
  }
}

const onSubmit = (event: Event) => {
  if (totalBytes.value > contactForm.maxTotalBytes) {
    event.preventDefault()
    fileError.value = 'Les pièces jointes dépassent 10 Mo au total. Retirez un fichier pour envoyer.'
    return
  }
  // Les champs de fichier restés vides (sélection annulée) ne sont pas envoyés.
  attachments.value
    .filter((a) => a.file === null)
    .forEach((a) => inputs.get(a.id)?.removeAttribute('name'))
  submitting.value = true
}
</script>

<template>
  <div>
    <p
      v-if="sent"
      role="status"
      class="mb-8 rounded-lg border border-indigo bg-indigo-soft px-4 py-3 text-ink"
    >
      Message envoyé. Je vous réponds par email dès que possible.
    </p>

    <form
      :action="action"
      method="POST"
      enctype="multipart/form-data"
      class="space-y-6"
      @submit="onSubmit"
    >
      <!-- Champs FormSubmit -->
      <input type="hidden" name="_subject" :value="`Portfolio : ${subject}`" />
      <input type="hidden" name="_next" :value="nextUrl" />
      <input type="hidden" name="_template" value="table" />
      <input
        type="text"
        name="_honey"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        class="hidden"
      />

      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <label for="cf-name" class="block font-medium">Votre nom</label>
          <input
            id="cf-name"
            name="nom"
            type="text"
            required
            autocomplete="name"
            class="field"
          />
        </div>
        <div>
          <label for="cf-email" class="block font-medium">Votre email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autocomplete="email"
            aria-describedby="cf-email-hint"
            class="field"
          />
          <p id="cf-email-hint" class="mt-1 text-[0.85rem] text-muted">Pour que je puisse vous répondre.</p>
        </div>
      </div>

      <div>
        <label for="cf-subject" class="block font-medium">Objet</label>
        <input
          id="cf-subject"
          v-model="subject"
          name="objet"
          type="text"
          required
          maxlength="150"
          class="field"
        />
      </div>

      <div>
        <label for="cf-message" class="block font-medium">Message</label>
        <textarea id="cf-message" name="message" required rows="7" class="field resize-y" />
      </div>

      <div>
        <p id="cf-files-label" class="font-medium">Pièces jointes</p>
        <p id="cf-files-hint" class="mt-1 text-[0.85rem] text-muted">
          Facultatif. PDF, documents Office, images, texte ou ZIP, 10 Mo au total.
        </p>

        <div class="sr-only">
          <input
            v-for="item in attachments"
            :key="item.id"
            :ref="(el) => setInput(item.id, el)"
            type="file"
            :name="`piece_jointe_${item.id}`"
            :accept="contactForm.accept"
            tabindex="-1"
            @change="onFileChange(item.id, $event)"
            @cancel="item.file === null && removeAttachment(item.id)"
          />
        </div>

        <ul v-if="chosen.length" class="mt-3 space-y-2" aria-labelledby="cf-files-label">
          <li
            v-for="item in chosen"
            :key="item.id"
            class="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2"
          >
            <Paperclip :size="16" class="shrink-0 text-muted" aria-hidden="true" />
            <span class="min-w-0 flex-1 truncate">{{ item.file.name }}</span>
            <span class="shrink-0 text-[0.85rem] text-muted tabular-nums">
              {{ formatSize(item.file.size) }}
            </span>
            <button
              type="button"
              class="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:text-ink"
              :aria-label="`Retirer ${item.file.name}`"
              @click="removeAttachment(item.id)"
            >
              <X :size="16" aria-hidden="true" />
            </button>
          </li>
        </ul>

        <button
          type="button"
          class="mt-3 inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 font-medium text-ink transition-colors hover:border-ink"
          aria-describedby="cf-files-hint"
          @click="addAttachment"
        >
          <Paperclip :size="17" aria-hidden="true" />
          Ajouter une pièce jointe
        </button>
        <p v-if="chosen.length" class="mt-2 text-[0.85rem] text-muted tabular-nums">
          {{ formatSize(totalBytes) }} sur 10 Mo
        </p>
        <p v-if="fileError" role="alert" class="mt-2 text-[0.9rem] text-ochre">{{ fileError }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
        <button
          type="submit"
          :disabled="submitting"
          class="inline-flex items-center rounded-lg bg-indigo px-6 py-3 font-medium text-on-indigo transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {{ submitting ? 'Envoi en cours…' : 'Envoyer le message' }}
        </button>
        <p class="max-w-[26rem] text-[0.85rem] text-muted">
          L’envoi passe par FormSubmit, qui peut vous demander une vérification anti-spam avant de
          vous ramener ici.
        </p>
      </div>
    </form>
  </div>
</template>

<style scoped>
@reference '../assets/main.css';

.field {
  @apply mt-2 block w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-ink transition-colors;
}

.field:focus {
  @apply border-indigo outline-none;
  box-shadow: 0 0 0 1px var(--indigo);
}
</style>
