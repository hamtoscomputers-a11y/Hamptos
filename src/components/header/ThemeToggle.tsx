import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

interface ThemeToggleProps {
  className?: string
  /** Show the "Light mode" / "Dark mode" label beside the icon (drawer). */
  withLabel?: boolean
}

/**
 * Light/dark switch. The first visit follows the device setting; once the
 * visitor picks one, next-themes remembers it in this browser.
 *
 * Renders a placeholder of the same size until mounted, because the theme is
 * only known in the browser and a mismatched icon would flash on load.
 */
const ThemeToggle = ({ className = "", withLabel = false }: ThemeToggleProps) => {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === "dark"
  const next = isDark ? "light" : "dark"
  const label = `Switch to ${next} mode`

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
      className={`flex items-center gap-2 rounded-lg p-2 text-ink transition-colors hover:bg-fg/[0.06] ${className}`}
    >
      {mounted ? (
        isDark ? <Sun size={20} strokeWidth={1.75} aria-hidden /> : <Moon size={20} strokeWidth={1.75} aria-hidden />
      ) : (
        <span className="h-5 w-5" aria-hidden />
      )}
      {withLabel && <span className="text-[14px]">{mounted ? (isDark ? "Light mode" : "Dark mode") : "Theme"}</span>}
    </button>
  )
}

export default ThemeToggle
