import React from 'react'

const ToDoInput = () => {
  return (
    <div className='flex  p-2 w-full'>
        <input type="text" className='border  w- h-10' />
        <button className='ml-2 w-25 p-1 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded cursor-pointer'>Add Todo</button>
    </div>
  )
}

export default ToDoInput