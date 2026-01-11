import React from 'react'
import FormInput from './FormInput'
import FormOutput from './FormOutput'

// const Form = ({ addData, data, handleDelete }) => {
//   return (
//     <>
//       <div className='border flex flex-col justify-center items-center w-1/3 mx-auto mt-10 shadow-lg rounded-lg bg-gray-100'>
//         <FormInput addData={addData} />
//         <FormOutput data={data} handleDelete={handleDelete} />
//       </div>
//     </>
//   )
// }

const Form = () => {
  return (
    <>
      <div className='border flex flex-col justify-center items-center w-2/3 mx-auto mt-10 shadow-lg rounded-lg bg-gray-100'>
        <FormInput />
        <FormOutput />
      </div>
    </>
  )
}

export default Form
