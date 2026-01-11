import React, { useState } from 'react'
import {useDispatch,useSelector} from "react-redux"
import {todoAdded, todoDeleted, todoToggled} from "./features/Todoslice"

const App = () => {
  const [text,setText]=useState("")
  const todos= useSelector(state=>state.todo.todos)
  const dispatch= useDispatch()
  
  return (
    <div>
      <input value={text} onChange={e=> setText(e.target.value)} placeholder="Enter" />
      <button onClick={()=>{
        dispatch(todoAdded(text));
        setText("")
      }}>Add</button>

      <ul>
        {todos.map((todo,index)=>(
          <li key={index}>
            <span onClick={()=>dispatch(todoToggled(index))} style={{cursor:"pointer", textDecoration: todo.completed? "line-through":"none"}}>{todo.text}</span>
            <button onClick={()=>dispatch(todoDeleted(index))} style={{marginLeft:"10px"}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App