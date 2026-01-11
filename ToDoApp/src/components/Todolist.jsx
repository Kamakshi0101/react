import React from 'react'
import Todoitems from './Todoitems'

const Todolist = ({todos,setTodos}) => {
    const sortedTodos= todos.slice().sort((a,b)=>Number(a.done)-Number(b.done))
  return (
    <div>
        {sortedTodos.map((item)=>(
            <Todoitems key={item.name} item={item} todos={todos} setTodos={setTodos} />
        ))}
    </div>
  )
}

export default Todolist