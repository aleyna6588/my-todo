import { useEffect, useState } from 'react'
import type { Theme } from '../types'
import { getCookie, setCookie } from '../utils/cookies'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (getCookie('theme') === 'dark' ? 'dark' : 'light'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    setCookie('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}
