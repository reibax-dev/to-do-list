import Icon from './Icon.jsx'
import styles from './TaskCount.module.css'

/**
 * Muestra el total de tareas y cuántas están pendientes o completadas.
 * @param {object} props - Propiedades del componente.
 * @param {number} props.totalCount - Número total de tareas.
 * @param {number} props.pendingCount - Número de tareas pendientes.
 * @param {number} props.completeCount - Número de tareas completadas.
 * @param {number} props.addedToday - Tareas de la lista creadas hoy en horario local.
 */
export default function TaskCount({ totalCount, pendingCount, completeCount, addedToday }) {
  const stats = [
    { label: 'Total tasks', icon: 'layers', count: totalCount },
    { label: 'Pending', icon: 'clock', count: pendingCount },
    { label: 'Completed', icon: 'check', count: completeCount },
    { label: 'Added today', icon: 'calendar', count: addedToday },
  ]

  return (
    <dl className = {styles.cards}>
      {stats.map(({ label, icon, count }) => (
        <div key = {label}>
          <dt><Icon name = {icon} />{label}</dt>
          <dd>{count}</dd>
        </div>
      ))}
    </dl>
  )
}
