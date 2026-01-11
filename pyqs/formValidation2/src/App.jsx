import React, { useState } from 'react'

const App = () => {
  const [name,setName]= useState("")
  const [email,setEmail]=useState("")
  const [nameError, setNameError]=useState("")
  const [emailError, setEmailError]= useState("")
  function handleSubmit(e)
    {
      e.preventDefault()
      if(nameError || emailError || !name ||!email)
      {
        alert("fix all errors")
        return
      }
      else{
        alert("form submitted")
      }
    }
    function handleNameError(e)
    {
      const value=e.target.value
      setName(value)
      if(value.trim().length<=2)
      {
        setNameError("Name must be atleast 2 characters")
      }
      else{
        setNameError("")
      }
    }
    function handleEmailError(e)
    {
      const value= e.target.value
      setEmail(value)
      const emailp= /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if(!emailp.test(value))
      {
        setEmailError("enter valid email address")
      }
      else{
        setEmailError("")
      }
    }
  return (
    

    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder="name" value={name} onChange={handleNameError} style={{
              border: nameError ? "2px solid red" : "1px solid black"}}/>
              {nameError && (
                <p style={{ color: "red" }}>{nameError}</p>
              )}
        <input type="email" placeholder="email" value={email} onChange={handleEmailError} style={{
              border: nameError ? "2px solid red" : "1px solid black"}}/>
              {emailError && (
                <p style={{ color: "red" }}>{emailError}</p>
              )}
        <button type="submit">Submit</button>

      </form>
    </div>
  )
}

export default App