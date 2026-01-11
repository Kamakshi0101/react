import React,{useState,useCallback,useEffect,useRef} from 'react'

const App = () => {
  const [length,setLength]= useState(8)
  const [numberAllowed,setNumberAllowed]=useState(false)
  const [charAllowed,setCharAllowed]=useState(false)
  const [password,setPassword]=useState("")
   const passwordRef = useRef(null)

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str= "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*()_+{}|:<>?-=[];',./`~"

    for(let i=0;i<length;i++)
    {
      let char= Math.floor(Math.random()*str.length)
      pass+=str.charAt(char)
    }
    setPassword(pass)
  },[length,numberAllowed,charAllowed])
  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator])
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  return (
    <>
    <div className='flex flex-col justify-center items-center h-screen bg-black gap-4 '>
      <h1 className='text-4xl text-center text-white'>Password Generator</h1>
      
        <div className='flex flex-col gap-4 bg-gray-800 p-6 rounded'>
          <input type="text" ref={passwordRef} value={password} readOnly placeholder='password' className="text-white px-4 py-2 rounded bg-gray-700" />
          <button onClick={copyPasswordToClipboard} className='bg-blue-500 text-white px-4 py-2 rounded'>copy</button>
        </div>
        <div className='flex text-sm gap-x-2 bg-gray-800 p-7 rounded flex-col'>
      <div className='flex items-center gap-x-1'>
        <input 
        type="range"
        min={6}
        max={100}
        value={length}
         className='cursor-pointer'
         onChange={(e) => {setLength(e.target.value)}}
          />
          <label className='text-white'>Length: {length}</label>
      </div>
      <div className="flex items-center gap-x-1 bg-gray-800">
      <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={() => {
              setNumberAllowed((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput" className='text-white'>Numbers</label>
      </div>
      <div className="flex items-center gap-x-1 bg-gray-800">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput" className='text-white'>Characters</label>
      </div>
      
    </div>
    </div>
    </>
  )
}

export default App