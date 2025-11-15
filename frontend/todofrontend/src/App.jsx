import React from 'react'
import CreateTodo from './components/CreateTodo'
import Todos from './components/Todos'
import { useState } from 'react'

function App() {
  const [todos,setTodos] = useState([])
  return (
   <>
    <CreateTodo setTodos={setTodos} />

    <Todos todos={todos}/>
   </>
  )
}

export default App