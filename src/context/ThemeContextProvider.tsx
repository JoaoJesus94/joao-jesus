'use client'

import { createContext, type ReactNode, useState } from 'react'

type Theme = 'light' | 'dark'

export interface IThemeContext {
  theme: Theme
  toggleTheme?: () => void
}

interface ThemeContextProviderProps {
  themeFromCookies: Theme
  children: ReactNode
}

export const ThemeContext = createContext<IThemeContext>({ theme: 'light', toggleTheme: undefined })

export function ThemeContextProvider({ themeFromCookies, children }: ThemeContextProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<IThemeContext['theme']>(themeFromCookies)

  const toggleThemeHandler = () => {
    setCurrentTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light'
      document.documentElement.classList.replace(prevTheme, newTheme)
      // biome-ignore lint/suspicious/noDocumentCookie: Cookie Store API isn't supported in Safari/Firefox yet
      document.cookie = `theme=${newTheme};`
      return newTheme
    })
  }

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme: toggleThemeHandler }}>
      {children}
    </ThemeContext.Provider>
  )
}
