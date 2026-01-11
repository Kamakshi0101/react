import React from 'react'
import { useState } from 'react'
const Counter = () => {
    let [count, setCount] = useState(0);
  return (
    <>
        <div className='flex flex-col justify-center items-center min-h-screen '>COUNTER
            <div className='border w-25 flex justify-center items-center p-4 rounded-sm shadow-lg bg-linear-to-r from-white to-purple-600'>
                <button onClick={()=>{setCount(count+1)}} className='cursor-pointer text-green-600 text-4xl shadow-2xl '>+</button>

                <div className='text-4xl mx-4'>{count}</div>

                <button onClick={()=>{setCount(count-1)}} className='cursor-pointer text-red-600 text-4xl shadow-2xl '>-</button>
            </div>
        </div>
    </>
  )
}

export default Counter