import React, {useRef} from 'react'
import { useContext } from 'react'
import MyContext from './MyContext'


// const FormInput = ({addData, handleDelete}) => {
//     let inputData= useRef()
//     let inputData2= useRef()
//     let inputData3= useRef()

    // function handleAdd()
    // {
    //     //addData(inputData.current.value)
    //     let newData= {
    //       name: inputData.current.value,
    //       regn_num: inputData2.current.value,
    //       cgpa:inputData3.current.value
    //     }
    //     console.log(newData)
    //     addData(newData)
    //     inputData.current.value = ""
    //     inputData2.current.value = ""
    //     inputData3.current.value = ""
    // }
const FormInput = () => {
    const { addData } = useContext(MyContext);
    let inputData = useRef()
    let inputData2 = useRef()
    let inputData3 = useRef()
    
    function handleAdd(e)
    {
        e.preventDefault()
        //addData(inputData.current.value)
        let newData= {
          email: inputData.current.value,
          password: inputData2.current.value,
          number: inputData3.current.value
        }
        console.log(newData)
        addData(newData)
        inputData.current.value = ""
        inputData2.current.value = ""
        inputData3.current.value = ""

    }
    
  return (
    <>
    {/* <div className='flex items-center justify-center mt-10'> */}
      {/* <div className='flex gap-3 m-3 '>
        <input ref={inputData} type="text" placeholder='name'  className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white'/>
        <input ref={inputData2} type="text" placeholder='regn number'  className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white'/>
        <input ref={inputData3} type="text" placeholder='cgpa' className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white'/>
        <button onClick={handleAdd} className='bg-blue-600 text-white font-bold px-4 py-2 w-1/3 rounded shadow hover:bg-blue-700'>Add Data</button>
      </div> */}
      <form onSubmit={handleAdd} className=' flex gap-3 m-3 p-4' >
        
        <input ref={inputData} type="email" placeholder='email'  className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white' />
        <input ref={inputData2} type="password" placeholder='password'  className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white' pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}" minLength={6} />
        <input ref={inputData3} type="tel" pattern='[0-9]{10}' placeholder='phone'  className='flex-2 w-2/3 border border-gray-300 rounded shadow-sm bg-white' />
        <button type="submit" className='bg-blue-600 text-white font-bold px-4 py-2 w-1/3 rounded shadow hover:bg-blue-700'>Add Data</button>
      </form>
    {/* </div> */}
    </>
    
  )
}

export default FormInput