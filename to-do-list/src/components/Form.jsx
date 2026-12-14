import { useState } from 'react'
import Icon from './Icon.jsx'
import styles from './Form.module.css'

/**
 * Recoge la descripción de una tarea nueva.
 * @param {object} props - Propiedades del componente.
 * @param {(description: string) => void} props.onAdd - Recibe el texto cuando se envía el formulario.
 */
export default function Form({ onAdd }) {
  const [description, setDescription] = useState('')

  /**
   * Envía la descripción a App y vacía el campo.
   * @param {import('react').SubmitEvent<HTMLFormElement>} event - Evento de envío.
   */
  function handleSubmit(event) {
    event.preventDefault()
    onAdd(description)
    setDescription('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Icon name="pencil" />
      <input
        id="task-input"
        aria-label="Task description"
        placeholder="What do you need to do?"
        value={description}
        onChange={event => setDescription(event.target.value)}
      />
      <button type="submit" aria-label="Add task">
        <Icon name="plus" />
        <span>Add task</span>
      </button>
    </form>
  )
}
