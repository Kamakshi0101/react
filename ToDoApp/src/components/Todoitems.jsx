import React from 'react'

const Todoitems = ({item, todos, setTodos}) => {
    function handleDelete(item)
    {
        setTodos(todos.filter((todo)=>todo!==item))
    }
    function handleClick(item)
    {
        const newArr= todos.map((todo)=>item===todo.name?{...todo,done:!todo.done}:todo)
        setTodos(newArr)
        console.log(newArr)
    }
  return (
    <div>
    <span 
      onClick={()=>handleClick(item.name)} 
      className={`cursor-pointer ${item.done ? 'line-through text-gray-500' : 'text-black'}`}
    >
      {item.name}
    </span>
    <span>
        <button className='border rounded bg-red-500 px-2 m-3 hover:cursor-pointer hover:bg-red-600' onClick={()=>handleDelete(item)}>delete</button>
    </span>
    </div>
  )
}

export default Todoitems