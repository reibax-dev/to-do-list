


/**
 * Muestra el total de tareas y cuántas están pendientes o completadas.
 * @param {object} props - Propiedades del componente.
 * @param {number} props.totalCount - Número total de tareas.
 * @param {number} props.pendingCount - Número de tareas pendientes.
 * @param {number} props.completeCount - Número de tareas completadas.
 * @param {() => void} props.onDeleteComplete - Función sin argumentos que borra las tareas completadas.
 */
export default function TaskCount({ totalCount, pendingCount, completeCount , onDeleteComplete }) {
  return (
    <>
      <p>{totalCount} total</p>
      <p>{pendingCount} pending</p>
      <p>{completeCount} completed</p>
      <button type = "button"  aria-pressed = 'delete complete' onClick = { onDeleteComplete } disabled = {completeCount === 0}>❌❌</button>
    </>
  )
}