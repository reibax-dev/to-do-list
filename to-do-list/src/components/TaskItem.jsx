export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input
          type = "checkbox"
          checked = {task.done}
          onChange = {() => onToggle(task.id)}
        />
        {task.description}
      </label>
      <button type = "button" aria-label = "Delete task" onClick = {() => onDelete(task.id)}>
         ❌
      </button>
    </li>
  )
}
