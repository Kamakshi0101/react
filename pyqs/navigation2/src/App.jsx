import React from 'react'
import { Routes,Route,Navigate } from 'react-router-dom'
import Quiz from "../src/components/Quiz"
import Review from "../src/components/Review"
import Submit from "../src/components/Submit"
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/quiz" />} />
        <Route path="/quiz" element={<Quiz />}></Route>
        <Route path="/result" element={<Submit />}></Route>
        <Route path="/review" element={<Review />}></Route>
        
      </Routes>
    </div>
  )
}

export default App