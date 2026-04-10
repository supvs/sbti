import { ref } from 'vue'

export const THEMES = [
  { id: 'neon',   name: '暗黑霓虹', color: '#c8ff00' },
  { id: 'ocean',  name: '白蓝',     color: '#1a6ef5' },
  { id: 'paper',  name: '浅色纸张', color: '#d4500a' },
  { id: 'violet', name: '白紫',     color: '#7c3aed' },
  { id: 'peach',  name: '白橙',     color: '#ea580c' },
]

export function useThemeStore() {
  const current = ref(localStorage.getItem('sbti-theme') || 'neon')

  function setTheme(id) {
    current.value = id
    document.documentElement.setAttribute('data-theme', id)
    localStorage.setItem('sbti-theme', id)
  }

  function init() {
    setTheme(current.value)
  }

  return { current, themes: THEMES, setTheme, init }
}
