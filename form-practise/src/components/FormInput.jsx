import React, { useRef } from 'react'

const formInput = ({addData}) => {
  let inputData= useRef()
  function handleAdd()
  {
    addData(inputData.current.value)
  }
  return (
    <>
        <div>
            <input ref={handleAdd} type="text" placeholder='name' className='border'/>
            <button className='border'>Submit</button>
        </div>
    </>
  )
}

export default formInput