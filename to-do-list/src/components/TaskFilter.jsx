

/**
 * Muestra los botones de filtro e indica cuál está activo.
 * @param {object} props - Propiedades del componente.
 * @param {'all' | 'pending' | 'completed'} props.filter - Filtro seleccionado.
 * @param {(filter: 'all' | 'pending' | 'completed') => void} props.setFilter - Cambia el filtro activo.
 */
export default function Filter ( { filter , setFilter }) {
    return (
        <div className="task-filters">
            <button type = "button"  aria-pressed = {filter === 'pending'} onClick = {() => setFilter('pending')}>
            Pending</button>
            <button type = "button"  aria-pressed = {filter === 'all'}  onClick = {() => setFilter('all')}>
            All</button>
            <button type = "button"  aria-pressed = {filter === 'completed'} onClick = {() => setFilter('completed')}>
            Completed</button>
            
        </div>
    
    )
}