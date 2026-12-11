
import { useState} from 'react';


export default function Form ( { onAdd }) {
    const [ description, setDescription ] = useState ('');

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