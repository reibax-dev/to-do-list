import { useEffect, useState } from 'react'
import { Task } from './models/task-model.js'
import Form from './components/Form.jsx'
import TaskList from './components/TaskList.jsx'
import TaskFilter from './components/TaskFilter.jsx'
import TaskCount from './components/TaskCount.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

const TASKS_STORAGE_KEY = 'todo-list-tasks'
const THEME_STORAGE_KEY = 'todo-list-theme'

/**
 * Recupera la lista guardada en localStorage.
 * @returns {{id: string, description: string, done: boolean}[]} Tareas válidas guardadas o un array vacío si no se puede recuperar ninguna.
 */
function loadTask() {
  try {
    const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY)
    if (savedTasks === null) return []

    const tasks = JSON.parse(savedTasks)
    if (!Array.isArray(tasks)) return []

    return tasks.filter(task =>
      task !== null &&
      typeof task === 'object' &&
      typeof task.id === 'string' &&
      typeof task.description === 'string' &&
      typeof task.done === 'boolean'
    )
  } catch {
    return []
  }
}

/**
 * Recupera la preferencia de tema guardada.
 * @returns {'light' | 'dark'} Tema guardado o claro por defecto.
 */
function loadTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function App() {
  const [ tasks, setTasks ] = useState ( loadTask)  
  const [ filter , setFilter ] = useState ('all')
  const [theme, setTheme] = useState(loadTheme)

  useEffect (function saveTasks() {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify (tasks))
    } catch (error) {
      console.warn('Could not save tasks to localStorage.', error)
    }
  }, [tasks])

  useEffect(function applyTheme() {
    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch (error) {
      console.warn('Could not save theme to localStorage.', error)
    }
  }, [theme])

  /**
   * Añade una tarea si la descripción contiene texto.
   * @param {string} description - Texto introducido en el formulario.
   */
  function addTask (description) {
    const text = description.trim()
    if (!text) return

    const newTask = new Task ( text )
    setTasks( currentTasks => [...currentTasks, newTask])
  }

  /**
   * Marca o desmarca una tarea como completada.
   * @param {string} id - Identificador único de la tarea que se quiere cambiar.
   */
  function toggleTask(id) {
    setTasks( currentTasks => currentTasks.map (task => {
      if (task.id !== id) return task

      return { ...task, done: !task.done }
    }))
  }

  /**
   * Borra una tarea de la lista.
   * @param {string} id - Identificador único de la tarea que se quiere borrar.
   */
  function deleteTask (id) {
    setTasks ( currentTasks => currentTasks.filter (task => {
      if (task.id !== id) return task

    }))
  }

  /** 
   * Borra las tareas completadas de la lista completa.
   */
  function deleteCompleted() {
    setTasks(currentTasks => currentTasks.filter(task => !task.done))
  }

  const pendingCount = tasks.filter(task => !task.done).length
  const completeCount = tasks.filter(task => task.done).length

  let visibleTasks = tasks
  if (filter === 'pending') {
    visibleTasks = tasks.filter(task => !task.done)
  }
  if (filter === 'completed') {
    visibleTasks = tasks.filter(task => task.done)
  }

  return (
    <>
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <Form onAdd = {addTask} />
      <p>{filter.toUpperCase()}</p>
      <TaskList tasks = {visibleTasks} filter={filter} onToggle = { toggleTask } onDelete = { deleteTask }/>
      <TaskFilter filter = {filter} setFilter = { setFilter} />
      <TaskCount totalCount = {tasks.length} pendingCount = {pendingCount} completeCount = {completeCount } onDeleteCompleted={deleteCompleted} />
    </>
  )
}

export default App
  

