import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

export function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className={`inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      {isLight ? (
        <Moon className="size-4 text-zinc-700" />
      ) : (
        <Sun className="size-4 text-amber-300" />
      )}
      <span className="hidden text-[11px] text-muted-foreground sm:inline">
        {isLight ? 'Dark' : 'Light'}
      </span>
    </button>
  )
}

export default ThemeToggle
