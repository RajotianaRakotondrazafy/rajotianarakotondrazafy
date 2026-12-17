<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import type { Screenshot } from '@/data/screenshots'

const props = defineProps<{ shots: Screenshot[]; title: string }>()

const dialog = ref<HTMLDialogElement | null>(null)
const index = ref(0)
const current = computed(() => props.shots[index.value])
const many = computed(() => props.shots.length > 1)

const open = (i: number) => {
  index.value = i
  dialog.value?.showModal()
}

const close = () => dialog.value?.close()

const step = (delta: number) => {
  const n = props.shots.length
  index.value = (index.value + delta + n) % n
}

const onKey = (event: KeyboardEvent) => {
  if (!many.value) return
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

// Un clic sur le fond (hors de l'image et des boutons) ferme la visionneuse.
const onBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <div>
    <button
      type="button"
      class="block w-full overflow-hidden rounded-[10px] border border-line bg-surface"
      :aria-label="`Agrandir : ${shots[0]!.alt}`"
      @click="open(0)"
    >
      <img
        :src="shots[0]!.src"
        :alt="shots[0]!.alt"
        loading="lazy"
        class="block aspect-[16/10] w-full object-cover object-top"
      />
    </button>

    <ul
      v-if="many"
      class="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4"
      :aria-label="`Autres captures de ${title}`"
    >
      <li v-for="(shot, i) in shots.slice(1)" :key="shot.src">
        <button
          type="button"
          class="block w-full overflow-hidden rounded-md border border-line bg-surface"
          :aria-label="`Agrandir : ${shot.alt}`"
          @click="open(i + 1)"
        >
          <img
            :src="shot.src"
            :alt="shot.alt"
            loading="lazy"
            class="block aspect-[16/10] w-full object-cover object-top"
          />
        </button>
      </li>
    </ul>

    <dialog
      ref="dialog"
      class="viewer"
      :aria-label="`Captures de ${title}`"
      @keydown="onKey"
      @click="onBackdrop"
    >
      <figure v-if="current" class="flex h-full flex-col gap-3">
        <div class="flex items-center justify-between gap-4">
          <p class="text-[0.9rem] text-muted tabular-nums">
            <template v-if="many">{{ index + 1 }} sur {{ shots.length }}</template>
          </p>
          <button
            type="button"
            class="grid size-10 place-items-center rounded-md text-ink"
            aria-label="Fermer"
            @click="close"
          >
            <X :size="22" aria-hidden="true" />
          </button>
        </div>
        <img :src="current.src" :alt="current.alt" class="min-h-0 flex-1 object-contain" />
        <figcaption class="flex items-center justify-between gap-4">
          <button
            v-if="many"
            type="button"
            class="grid size-10 shrink-0 place-items-center rounded-md border border-line text-ink"
            aria-label="Capture précédente"
            @click="step(-1)"
          >
            <ChevronLeft :size="20" aria-hidden="true" />
          </button>
          <span class="flex-1 text-center">{{ current.alt }}</span>
          <button
            v-if="many"
            type="button"
            class="grid size-10 shrink-0 place-items-center rounded-md border border-line text-ink"
            aria-label="Capture suivante"
            @click="step(1)"
          >
            <ChevronRight :size="20" aria-hidden="true" />
          </button>
        </figcaption>
      </figure>
    </dialog>
  </div>
</template>

<style scoped>
.viewer {
  width: min(96vw, 1400px);
  height: min(92vh, 1000px);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 1rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--paper);
  color: var(--ink);
}

.viewer::backdrop {
  background: rgb(10 14 20 / 0.75);
}
</style>
