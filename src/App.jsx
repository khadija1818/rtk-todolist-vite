
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-10 px-4">


<h1 className="text-4xl font-bold text-white mb-8 text-center ">
 To-Do List App
</h1>


     <div className="w-full max-w-lg bg-zinc-900 rounded-lg shadow-lg p-6">
        <AddTodo />
        <Todos />
      </div>
    </div>
  )
}

export default App