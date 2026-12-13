/**
 * Muestra un botón que activa el tema contrario al actual.
 * @param {object} props - Propiedades del componente.
 * @param {'light' | 'dark'} props.theme - Tema activo.
 * @param {(theme: 'light' | 'dark') => void} props.setTheme - Cambia el tema activo.
 */
export default function ThemeToggle({ theme, setTheme }) {
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <button type="button" onClick={() => setTheme(nextTheme)}>
      {nextTheme.toUpperCase()} MODE
    </button>
  )
}
