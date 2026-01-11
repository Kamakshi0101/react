import React from 'react'
import { useNavigate } from 'react-router-dom'

const Review = () => {
    const navigate= useNavigate
  return (
    <div>
        <h3>Review Page</h3>
        <button onClick={()=>navigate(-2)}>Back To quiz</button>
        <button onClick={()=>navigate(-1)}>Back To Result</button>
    </div>
  )
}

export default Review