
import { useState} from 'react';


/**
 * Recoge la descripción de una tarea nueva.
 * @param {object} props - Propiedades del componente.
 * @param {(description: string) => void} props.onAdd - Recibe el texto cuando se envía el formulario.
 */
export default function Form ( { onAdd }) {
    const [ description, setDescription ] = useState ('');

    /**
     * Envía la descripción a App y vacía el campo.
     * @param {import('react').SubmitEvent<HTMLFormElement>} event - Evento de envío del formulario.
     */
    function handleSubmit (event) {
        event.preventDefault();
        onAdd(description);
        setDescription('');
    }

    return (
        <form onSubmit      = {handleSubmit}>
            <input 
                aria-label  = 'To Do Description'
                placeholder = 'What do you need To Do ???'
                value       = {description}
                onChange    = {event => setDescription(event.target.value)}
            />
            
            <button type='submit' aria-label = "Add task" >＋</button>
        </form>
    )
}