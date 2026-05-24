import { Sun, Moon } from '@phosphor-icons/react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer select-none rounded-lg border border-mono-300 p-2 text-mono-500 transition-all duration-200 hover:border-mono-600 hover:text-mono-800 dark:border-mono-600 dark:text-mono-400 dark:hover:border-mono-400 dark:hover:text-mono-100"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <Sun size={18} weight="regular" /> : <Moon size={18} weight="regular" />}
    </button>
  )
}
