import TareaItem from "./TareaItem.jsx";


export default function ListaTareas ( {tareas} ) {
    return (
        <ul>
            { tareas.map( tarea => (
                <TareaItem key = {tarea.id} tarea = {tarea} />
            ))}
        </ul>
    )

}
