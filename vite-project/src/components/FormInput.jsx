import React, {useRef} from 'react'


const FormInput = ({addData}) => {
    let inputData= useRef()
    function handleAdd()
    {
        addData(inputData.current.value)
    }
  return (
    <>
    <div className='bg-red-400 text-center text-4xl space-x-6 p-4'>
        <input ref={inputData} type="text"  className='border p-3'/>
        <button onClick={handleAdd} className='border p-3'>click to add data</button>
    </div>
    </>
    
  )
}

export default FormInput