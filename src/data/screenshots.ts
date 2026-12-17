import type { Project } from './profile'

// Toutes les images de src/assets/projects/, traitées par Vite (URL avec hash au build).
const files = import.meta.glob<string>('/src/assets/projects/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

export interface Screenshot {
  src: string
  alt: string
}

// Captures d'un projet, dans l'ordre déclaré dans profile.ts. Un fichier introuvable est ignoré
// (avec un avertissement en développement) plutôt que d'afficher une image cassée.
export function screenshotsOf(project: Project): Screenshot[] {
  return (project.screenshots ?? []).flatMap(({ file, alt }) => {
    const src = files[`/src/assets/projects/${project.slug}/${file}`]
    if (!src) {
      if (import.meta.env.DEV) {
        console.warn(`Capture introuvable : src/assets/projects/${project.slug}/${file}`)
      }
      return []
    }
    return [{ src, alt }]
  })
}
