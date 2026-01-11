import React from 'react'
import FormInput from './FormInput'
import FormOutput from './FormOutput'

const Form = ({addData}) => {
  return (
    <>
    <FormInput addData={addData}/>
    <FormOutput data={data}/>
    </>
  )
}

export default Form