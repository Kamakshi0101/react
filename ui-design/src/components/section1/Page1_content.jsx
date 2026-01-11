import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
const Page1_content = () => {
  return (
    <div className='py-3 px-9 flex justify-between gap-4 bg-black w-full h-screen mt-2'>
        <LeftContent />
        <RightContent />

    </div>
  )
}

export default Page1_content