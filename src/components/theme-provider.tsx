import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light";

type ThemeProviderProps = {
  children: React.ReactNode
  /** Used only when the device preference can't be read. */
  defaultTheme?: Theme
  storageKey?: string
}

const DARK_QUERY = "(prefers-color-scheme: dark)"

function readStoredTheme(storageKey: string): Theme | null {
  const stored = localStorage.getItem(storageKey)
  return stored === "light" || stored === "dark" ? stored : null
}

function getSystemTheme(fallback: Theme): Theme {
  if (typeof window.matchMedia !== "function") return fallback
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light"
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  // A saved choice from the toggle wins; otherwise follow the device setting.
  const [hasStoredChoice, setHasStoredChoice] = useState(() => readStoredTheme(storageKey) !== null)
  const [theme, setTheme] = useState<Theme>(
    () => readStoredTheme(storageKey) ?? getSystemTheme(defaultTheme)
  )

  // Until the visitor picks a theme, keep following live changes to the device setting.
  useEffect(() => {
    if (hasStoredChoice || typeof window.matchMedia !== "function") return
    const media = window.matchMedia(DARK_QUERY)
    const onChange = () => setTheme(media.matches ? "dark" : "light")
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [hasStoredChoice])

  useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setHasStoredChoice(true)
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if(context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
