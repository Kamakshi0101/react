import React from 'react'
import { createContext, useState } from 'react'
import ChildA from './components/ChildA'

//step1: create context
//const UserContext=createContext()

//step2: wrapp all child under provider
//step3:pass value

const ThemeContext=createContext()

const App = () => {
  // const [user,setUser]= useState({name:"kushu"})
  const [theme,setTheme]=useState('light')
  return (
    <>

    <ThemeContext.Provider value={{theme,setTheme}}>
      <div className='bg-amber-200 p-5 m-5' style={{backgroundColor:theme==='light'?"white":"black"}}>
        <ChildA />
      </div>
    </ThemeContext.Provider>


     {/* <UserContext.Provider value={user}>
      <ChildA />
     </UserContext.Provider> */}
    </>
  )
}

export default App
// export {UserContext}
export {ThemeContext}