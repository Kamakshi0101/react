import React, { useState } from 'react'


const Form = ({todos,setTodos}) => {
    const [todo,setTodo]=useState({name:"",done:false})
    function handleSubmit(e)
    {
        e.preventDefault()
        setTodos([...todos,todo])
        //console.log(todos)
        setTodo({name:"",done:false})
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="enter to task" onChange={(e)=>setTodo({name:e.target.value,done:false})} value={todo.name} className='border py-2 px-5' />
            <button type="submit" className='border m-3 rounded py-2 px-5 bg-blue-500 hover:cursor-pointer hover:bg-blue-600'>Add</button>
        </form>
    </div>
  )
}

export default Form