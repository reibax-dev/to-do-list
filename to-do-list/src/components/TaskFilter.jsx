import Icon from './Icon.jsx'
import styles from './TaskFilter.module.css'

const filters = [
  { value: 'all', label: 'All', icon: 'layers' },
  { value: 'pending', label: 'Pending', icon: 'clock' },
  { value: 'completed', label: 'Completed', icon: 'check' },
]

/**
 * Muestra los botones de filtro e indica cuál está activo.
 * @param {object} props - Propiedades del componente.
 * @param {'all' | 'pending' | 'completed'} props.filter - Filtro seleccionado.
 * @param {(filter: 'all' | 'pending' | 'completed') => void} props.setFilter - Cambia el filtro activo.
 */
export default function TaskFilter({ filter, setFilter }) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter tasks">
      {filters.map(({ value, label, icon }) => (
        <button
          key={value}
          aria-label={label}
          title={label}
          type="button"
          aria-pressed={filter === value}
          onClick={() => setFilter(value)}
        >
          <Icon name={icon} />
          <span>{label}</span>
        </button>
      ))}
      <button
        type="button"
        title="New task"
        aria-label="New task"
        onClick={() => document.getElementById('task-input')?.focus()}
      >
        <Icon name="plus" />
        <span>New task</span>
      </button>
    </div>
  )
}
