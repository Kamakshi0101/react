import React from 'react'
import { useNavigate } from 'react-router-dom'

const Quiz = () => {
    const navigate= useNavigate()
    function handleSubmit()
    {
        navigate("/result",{replace:true})
    }
  return (
    <div>
        <h3>Quiz page</h3>
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Quiz