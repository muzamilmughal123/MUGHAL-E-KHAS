import { useSyncExternalStore } from 'react'

const KEY = 'mkn-theme'
const listeners = new Set()

const read = () => (document.documentElement.classList.contains('light') ? 'light' : 'dark')

export function setTheme(theme) {
  const root = document.documentElement
  root.classList.add('theme-anim')
  root.classList.toggle('light', theme === 'light')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#FAF6EE' : '#0B0B0B')
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* storage unavailable */
  }
  setTimeout(() => root.classList.remove('theme-anim'), 450)
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark')
  return [theme, () => setTheme(theme === 'light' ? 'dark' : 'light')]
}
