import React, { useReducer } from 'react'

const Counter = () => {
    const initialState=0
    const reducer=(state,action)=>{
        switch(action)
        {
            case "Increment":
                return state+1
            case "Decrement":
                return state-1
        }
    }
    const [count,dispatch] = useReducer(reducer,initialState)
  return (
    <div className='p-5 m-5 border'>
        <button onClick={()=>dispatch("Increment")} className='border mr-2'>Increment</button>
        <button onClick={()=>dispatch("Decrement")} className='border'>Decrement</button>
        <h2 className='mt-5'>Count: {count}</h2>
    </div>
  )
}

export default Counter