import React,{useState,useMemo} from 'react'

const App = () => {
  const [input, setInput] = useState(0)
  function expensiveTask(input)
  {
    for(let i=0;i<1000000000;i++)
    {
     
    }
     return input*2;
  }
  let value=useMemo(()=>expensiveTask(input),[input])
  return (
    <div>
      <input type="number" placeholder='enter' onChange={(e)=>setInput(e.target.value)} />
      <div>{value}</div>
    </div>
    
  )
}

export default App