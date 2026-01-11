import React from 'react'
import Courselist from './components/Courselist'
import Coursedetails from './components/Coursedetails'
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/courses" element={<Courselist />} ></Route>
        <Route path="/courses/:id" element={<Coursedetails />} ></Route>
      </Routes>
    </div>
  )
}

export default App