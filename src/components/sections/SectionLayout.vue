<script setup lang="ts">
defineProps<{ id: string; title: string }>()
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="`${id}-title`"
    class="mx-auto grid max-w-6xl grid-cols-1 gap-8 border-t border-line px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-12"
  >
    <div class="lg:col-span-4">
      <div class="lg:sticky lg:top-24">
        <h2 :id="`${id}-title`" class="text-[2rem] leading-tight font-bold tracking-tight">
          {{ title }}
        </h2>
        <slot name="aside" />
      </div>
    </div>
    <div class="lg:col-span-8">
      <slot />
    </div>
  </section>
</template>
