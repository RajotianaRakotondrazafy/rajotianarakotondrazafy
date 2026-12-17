import { onMounted, onUnmounted, ref } from 'vue'

type Theme = 'light' | 'dark'

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

const readStored = (): Theme | null => {
  try {
    const value = localStorage.getItem('theme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

// Thème effectif : choix enregistré, sinon préférence du système.
export function useTheme() {
  const theme = ref<Theme>('light')

  const sync = () => {
    theme.value = readStored() ?? (media().matches ? 'dark' : 'light')
  }

  const toggle = () => {
    const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // stockage indisponible : le choix vaut pour cette visite seulement
    }
    theme.value = next
  }

  onMounted(() => {
    sync()
    media().addEventListener('change', sync)
  })
  onUnmounted(() => media().removeEventListener('change', sync))

  return { theme, toggle }
}
