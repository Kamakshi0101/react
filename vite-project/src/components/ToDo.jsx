import React from 'react'
import ToDoInput from './ToDoInput.jsx'
import ToDoOutput from './ToDoOutput.jsx'
const ToDo = () => {
  return (
    <>
    <div className='border-2  m-2 p-2 w-96'> To Do Input
        <div>
        <ToDoInput />
    </div>
    <div>To Do Output</div>
    <div>
        <ToDoOutput />
    </div>
    </div>
    
    </>
  )
}

export default ToDo