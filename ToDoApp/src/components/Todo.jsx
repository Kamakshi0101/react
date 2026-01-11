import React, { useState } from 'react'
// import Todoitems from './Todoitems'
import Form from './Form'
import Todolist from './Todolist'

const Todo = () => {
    
    const [todos,setTodos]=useState([])
    const completed=todos.filter((todo)=>todo.done).length
  return (
    <div className='p-6'>
        <Form todos={todos} setTodos={setTodos} />
        <Todolist todos={todos} setTodos={setTodos} />
        <div className='text-xl font-bold text-blue-600 mt-6 p-4 bg-gray-100 rounded'>
          Completed tasks: {completed}/{todos.length}
        </div>
    </div>
  )
}

export default Todo