import TaskItem from "./TaskItem.jsx";


/**
 * Muestra las tareas visibles y reenvía las acciones de cada fila.
 * @param {object} props - Propiedades del componente.
 * @param {{id: string, description: string, done: boolean}[]} props.tasks - Tareas visibles según el filtro activo.
 * @param {(id: string) => void} props.onToggle - Marca o desmarca la tarea con ese ID.
 * @param {(id: string) => void} props.onDelete - Borra la tarea con ese ID.
 */
export default function TaskList({ tasks, onToggle, onDelete }) {
    return (
        <ul>
            { tasks.map( task => (
                <TaskItem key = {task.id} task = {task} onToggle = {onToggle} onDelete = {onDelete} />
            ))}
        </ul>
    )

};
