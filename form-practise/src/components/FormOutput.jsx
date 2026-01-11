import React from 'react'

const formOutput = ({data}) => {
  return (
    <>
    <div>
        {data.map(value,index)}
    </div>
    </>
  )
}

export default formOutput