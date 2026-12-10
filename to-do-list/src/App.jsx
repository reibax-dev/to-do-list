import { useState } from 'react'
import { Tarea } from './models/tarea-model'
import Form from './components/Form.jsx'
import ListaTareas from './components/ListaTareas.jsx'
import './App.css'

function App() {
  const [ tareas, setTareas ] = useState ([])

  function addTarea (description) {
    const text = description.trim()
    if (!text) return

    const newTarea = new Tarea ( text )
    setTareas ( currentTareas => [...currentTareas, newTarea])
  }
  return (
    <>
      <Form onAdd = {addTarea} />
      <p>{tareas.length} tareas</p>
      <ListaTareas tareas = {tareas} />
    </>
  )
}

export default App
