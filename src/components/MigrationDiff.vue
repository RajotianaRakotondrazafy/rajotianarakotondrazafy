<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// Extrait illustratif du type de réécriture menée sur MGP-Extranet.
const legacy = [
  `$res = mysql_query("SELECT * FROM adherent WHERE actif = 1");`,
  `while ($row = mysql_fetch_assoc($res)) {`,
  `    echo '<tr><td>' . $row['nom'] . '</td></tr>';`,
  `}`,
]

const modern = [
  `#[Route('/adherents', name: 'adherent_index')]`,
  `public function index(AdherentRepository $repo): Response`,
  `{`,
  `    return $this->render('adherent/index.html.twig', [`,
  `        'adherents' => $repo->findActifs(),`,
  `    ]);`,
  `}`,
]

// legacy : code d'origine affiché seul ; migrated : diff complet
const migrated = ref(false)
let timer: number | undefined

const play = () => {
  migrated.value = false
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (migrated.value = true), 1100)
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) migrated.value = true
  else play()
})

onUnmounted(() => window.clearTimeout(timer))
</script>

<template>
  <figure class="diff" :class="{ 'is-migrated': migrated }">
    <div class="diff-bar">
      <span class="diff-file">src/Controller/AdherentController.php</span>
      <span class="diff-versions">
        <span class="v-old">PHP 5.6</span>
        <span aria-hidden="true">vers</span>
        <span class="v-new">Symfony 7.4</span>
      </span>
    </div>

    <div class="diff-body">
      <div
        v-for="(line, i) in legacy"
        :key="'old' + i"
        class="row row-old"
        :style="{ '--i': i }"
      >
        <span class="mark" aria-hidden="true">-</span>
        <code>{{ line }}</code>
      </div>
      <div
        v-for="(line, i) in modern"
        :key="'new' + i"
        class="row-wrap"
        :style="{ '--i': i }"
        :aria-hidden="!migrated"
      >
        <div class="row row-new">
          <span class="mark" aria-hidden="true">+</span>
          <code>{{ line }}</code>
        </div>
      </div>
    </div>

    <figcaption class="diff-caption">
      <span>Une requête <code>mysql_*</code> procédurale réécrite en contrôleur Symfony.</span>
      <button type="button" class="replay" @click="play">Rejouer la migration</button>
    </figcaption>
  </figure>
</template>

<style scoped>
.diff {
  margin: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  overflow: hidden;
}

.diff-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  padding: 0.6rem 1rem;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
}

.diff-versions {
  display: inline-flex;
  gap: 0.4rem;
}

.v-old {
  color: var(--ochre);
}

.v-new {
  color: var(--muted);
  transition: color 0.4s ease 0.6s;
}

.is-migrated .v-new {
  color: var(--indigo);
}

.diff-body {
  padding: 0.75rem 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  line-height: 1.75;
  font-variant-ligatures: none;
}

.row {
  display: flex;
  gap: 0.9rem;
  padding: 0 1rem 0 0;
  white-space: pre;
  min-width: max-content;
}

.row code {
  font: inherit;
}

.mark {
  flex: none;
  width: 1.6rem;
  text-align: center;
  user-select: none;
}

/* Lignes legacy : neutres, puis marquées comme retirées une par une */
.row-old {
  transition:
    background-color 0.35s ease,
    color 0.35s ease;
  transition-delay: calc(var(--i) * 110ms);
}

.row-old .mark {
  color: transparent;
  transition: color 0.35s ease;
  transition-delay: inherit;
}

.row-old code {
  text-decoration: line-through;
  text-decoration-color: transparent;
  transition: text-decoration-color 0.35s ease;
  transition-delay: inherit;
}

.is-migrated .row-old {
  background: var(--ochre-soft);
  color: var(--ochre);
}

.is-migrated .row-old .mark {
  color: var(--ochre);
}

.is-migrated .row-old code {
  text-decoration-color: currentColor;
}

/* Lignes modernes : dépliées une par une après le marquage */
.row-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.3s ease,
    opacity 0.3s ease;
  transition-delay: calc(600ms + var(--i) * 90ms);
}

.row-wrap > .row {
  overflow: hidden;
}

.is-migrated .row-wrap {
  grid-template-rows: 1fr;
  opacity: 1;
}

.row-new {
  background: var(--indigo-soft);
}

.row-new .mark {
  color: var(--indigo);
}

.diff-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem 1rem;
  padding: 0.7rem 1rem;
  border-top: 1px solid var(--line);
  font-size: 0.82rem;
  color: var(--muted);
}

.diff-caption code {
  font-family: var(--font-mono);
  font-size: 0.9em;
}

.replay {
  color: var(--indigo);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

/* Réinitialisation instantanée quand on rejoue */
.diff:not(.is-migrated) .row-old,
.diff:not(.is-migrated) .row-old .mark,
.diff:not(.is-migrated) .row-old code,
.diff:not(.is-migrated) .row-wrap {
  transition-duration: 0s;
  transition-delay: 0s;
}
</style>
