import { useState } from 'react'
import { Task } from './models/task-model.js'
import Form from './components/Form.jsx'
import TaskList from './components/TaskList.jsx'
import TaskFilter from './components/TaskFilter.jsx'
import TaskCount from './components/TaskCount.jsx'
import './App.css'

function loadTask () {
  return ([])
}

function App() {
  const [ tasks, setTasks ] = useState ([ loadTask ])
  const [ filter , setFilter ] = useState ('all')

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
      <Form onAdd = {addTask} />
      <p>{filter.toUpperCase()}</p>
      <TaskList tasks = {visibleTasks} onToggle = { toggleTask } onDelete = { deleteTask }/>
      <TaskFilter filter = {filter} setFilter = { setFilter} />
      <TaskCount totalCount = {tasks.length} pendingCount = {pendingCount} completeCount = {completeCount }/>
    </>
  )
}

export default App
  

