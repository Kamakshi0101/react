import React, { useState } from 'react'

const App = () => {
  const [color,setColor]= useState('white')
  return (
    <>
      <div className='text-white w-full h-screen' style={{backgroundColor:color}}>Background Changer
        <button className='bg-black text-white py-2 m-3 hover:cursor-pointer px-4 rounded-full ' onClick={()=>setColor('black')}>Black</button>
        <button className='bg-green-500 text-white py-2 m-3 hover:cursor-pointer px-4 rounded-full ' onClick={()=>setColor('green')}>green</button>
        <button className='bg-blue-500 text-white py-2 m-3 hover:cursor-pointer px-4 rounded-full ' onClick={()=>setColor('blue')}>Blue</button>
        <button className='bg-purple-500 text-white py-2 m-3 hover:cursor-pointer px-4 rounded-full ' onClick={()=>setColor('purple')}>Purple</button>
        <button className='bg-cyan-500 text-white py-2 m-3 hover:cursor-pointer px-4 rounded-full ' onClick={()=>setColor('cyan')}>Cyan</button>
      </div>
      

    </>
  )
}

export default App