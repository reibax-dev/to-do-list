import TaskItem from './TaskItem.jsx'
import styles from './TaskList.module.css'

const messages = {
  all: { title: 'No tasks yet', hint: 'Add your first task above to get started.' },
  pending: { title: 'No pending tasks', hint: 'New tasks will appear here.' },
  completed: { title: 'No completed tasks', hint: 'Check off a task to see it here.' },
}

/**
 * Muestra las tareas visibles y reenvía las acciones de cada fila.
 * Si el filtro activo no tiene tareas visibles, muestra su mensaje de lista vacía.
 * @param {object} props - Propiedades del componente.
 * @param {{id: string, description: string, done: boolean}[]} props.tasks - Tareas visibles según el filtro activo.
 * @param {'all' | 'pending' | 'completed'} props.filter - Filtro que determina el mensaje de lista vacía.
 * @param {(id: string) => void} props.onToggle - Marca o desmarca la tarea con ese ID.
 * @param {(id: string) => void} props.onDelete - Borra la tarea con ese ID.
 */
export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  if (tasks.length === 0) {
    const { title, hint } = messages[filter]

    return (
      <div className={styles.empty} role="status">
        <img src="/checklist.svg" alt="" />
        <h3>{title}</h3>
        <p>{hint}</p>
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
