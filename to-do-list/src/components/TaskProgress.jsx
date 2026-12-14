import Icon from './Icon.jsx'
import styles from './TaskProgress.module.css'

/**
 * Calcula el progreso de toda la lista, independientemente del filtro activo.
 * @param {object} props - Propiedades del gráfico.
 * @param {number} props.totalCount - Número total de tareas.
 * @param {number} props.completeCount - Tareas completadas.
 */
export default function TaskProgress({ totalCount, completeCount }) {
  const progress = totalCount === 0 ? 0 : Math.round(completeCount / totalCount * 100)

  return (
    <div className={styles.summary}>
      <h2><Icon name="chart" /> Progress</h2>
      <div
        className={styles.ring}
        role="progressbar"
        aria-label="Tasks completed"
        aria-valuenow={progress}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <linearGradient id="progress" x2="1" y2="1">
              <stop stopColor="var(--sage)" />
              <stop offset="1" stopColor="var(--forest)" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" />
          {progress > 0 && (
            <circle
              cx="60" cy="60" r="52" pathLength="100"
              stroke="url(#progress)" strokeDasharray="100" strokeDashoffset={100 - progress}
            />
          )}
        </svg>
        <strong>{progress}%</strong>
        <span>Completed</span>
      </div>

      <p>{completeCount} of {totalCount} tasks completed</p>
    </div>
  )
}
