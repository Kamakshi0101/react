import React from 'react'
import FormInput from '../../../form-project/src/components/FormInput'
import FormOutput from '../../../form-project/src/components/FormOutput'

const Form = (addData, data) => {
  return (
    <>
        <div>
            <FormInput addData={addData} />
            <FormOutput data={data}/>
        </div>
    </>
  )
}

export default Form