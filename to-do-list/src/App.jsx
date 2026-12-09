import { useState } from 'react'
import { Tarea } from './models/tarea-model'
import  Form from './components/form'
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
    <p>{ tareas.length} tareas</p>
    </>
  )
}

export default App
