


/**
 * Muestra el total de tareas y cuántas están pendientes o completadas.
 * @param {object} props - Propiedades del componente.
 * @param {number} props.totalCount - Número total de tareas.
 * @param {number} props.pendingCount - Número de tareas pendientes.
 * @param {number} props.completeCount - Número de tareas completadas.
 */
export default function TaskCount({ totalCount, pendingCount, completeCount }) {
  return (
    <>
      <p>{totalCount} total</p>
      <p>{pendingCount} pending</p>
      <p>{completeCount} completed</p>
    </>
  )
}