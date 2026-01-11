import React from 'react'
import MyContext from './MyContext'
import { useContext } from 'react'
// const FormOutput = ({data, handleDelete}) => {
  // return (
  //   <div className='p-1'>
  //       {data.map((value,index)=>(
  //           <div
  //               key={index}
  //               className='flex justify-between items-center w-100 m-2 bg-white mx-auto px-2 border-l-4 border-blue-500 shadow-md rounded'>
  //                   <span className=' p-2'>{index+1}.</span>
  //                   <span className=' p-2'>{value.name}</span>
  //                   <span className=' p-2'>{value.regn_num}</span>
  //                   <span className=' p-2'>{value.cgpa}</span>
  //                   <button onClick={() => handleDelete(index)} className=' bg-red-500 hover:bg-red-600 text-white rounded my-2 p-2'>Delete</button>{" "}

        
//     </div>
//     ))}
//     </div>
//   )
// }

const FormOutput = () => {
  let { data, handleDelete } = React.useContext(MyContext);
  return (
    <div className='p-1'>
        {data && data.map((value,index)=>(
            <div
                key={index}
                className='flex justify-between items-center w-150 m-2 bg-white mx-auto px-2 border-l-4 border-blue-500 shadow-md rounded'>
                    <span className=' p-2'>{index+1}.</span>
                    <span className=' p-2'>{value.email}</span>
                    <span className=' p-2'>{value.number}</span>
                    <span className=' p-2'>{value.password}</span>
                    <button onClick={() => handleDelete(index)} className=' bg-red-500 hover:bg-red-600 text-white rounded my-2 p-2'>Delete</button>{" "}
            </div>
        ))}
    </div>
  )
}

export default FormOutput