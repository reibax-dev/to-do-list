import Icon from './Icon.jsx'
import styles from './TaskItem.module.css'

/**
 * Muestra una tarea con sus controles para completarla o borrarla.
 * @param {object} props - Propiedades del componente.
 * @param {{id: string, description: string, done: boolean}} props.task - Tarea que se muestra en la fila.
 * @param {(id: string) => void} props.onToggle - Marca o desmarca la tarea con ese ID.
 * @param {(id: string) => void} props.onDelete - Borra la tarea con ese ID.
 */
export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={styles.row}>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span>{task.description}</span>
      </label>
      <button
        type="button"
        aria-label={`Delete task: ${task.description}`}
        onClick={() => onDelete(task.id)}
      >
        <Icon name="trash" />
      </button>
    </li>
  )
}
