import Icon from './Icon.jsx'
import styles from './ThemeToggle.module.css'

/**
 * Muestra un botón que activa el tema contrario al actual.
 * @param {object} props - Propiedades del componente.
 * @param {'light' | 'dark'} props.theme - Tema activo.
 * @param {(theme: 'light' | 'dark') => void} props.setTheme - Cambia el tema activo.
 */
export default function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === 'dark'
  const nextTheme = isDark ? 'light' : 'dark'

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={`Switch to ${nextTheme} mode`}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon name="sun" />
      <Icon name="moon" />
    </button>
  )
}
