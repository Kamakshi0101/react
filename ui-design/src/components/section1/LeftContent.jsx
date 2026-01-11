import React from 'react'
import { MoveUpRight } from 'lucide-react';
const LeftContent = () => {
  return (
    <div className='h-full w-1/3 p-3 bg-blue-500 flex flex-col justify-between'>
        <div>
            <h3 className='text-3xl'>Prospective <br/>Customer <br />Section</h3>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus perferendis distinctio dolore inventore reprehenderit officiis aut consequatur reiciendis debitis consectetur iure ipsum iste repudiandae, voluptate explicabo quidem labore unde repellat?</p>
        </div>
        <div>
            <MoveUpRight />
        </div>
    </div>
  )
}

export default LeftContent