import { useState } from 'react'
import { Task } from './models/task-model.js'
import Form from './components/Form.jsx'
import TaskList from './components/TaskList.jsx'
import './App.css'

function App() {
  const [ tasks, setTasks ] = useState ([])

  function addTask (description) {
    const text = description.trim()
    if (!text) return

    const newTask = new Task ( text )
    setTasks( currentTasks => [...currentTasks, newTask])
  }

  function toggleTask(id) {
    setTasks( currentTasks => currentTasks.map (task => {
      if (task.id !== id) return task

      return { ...task, done: !task.done }
    }))
  }

  function deleteTask (id) {
    setTasks( currentTasks => currentTasks.filter (task => {
      if (task.id !== id) return task

    }))
  }


  return (
    <>
      <Form onAdd = {addTask} />
      <p>{tasks.length} tasks</p>
      <TaskList tasks = {tasks} onToggle = { toggleTask } onDelete = { deleteTask }/>
    </>
  )
}

export default App
  

