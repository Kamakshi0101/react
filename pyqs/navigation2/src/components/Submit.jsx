import React from 'react'
import { useNavigate } from 'react-router-dom'

const Submit = () => {
    const navigate= useNavigate()
  return (
    <div>
        <h3>Result page</h3>
        <button onClick={()=>navigate("/review")}>Review</button>
        <button onClick={()=>{navigate(-1)}}>Back</button>
    </div>
  )
}

export default Submit