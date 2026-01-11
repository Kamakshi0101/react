import React, {useEffect, useState } from "react";
import Form from './components/Form'
import MyContext from "./components/MyContext";
// import { useReducer } from "react";

// function reducer(state, action)
// {
//   switch(action.type)
//   {
//     case "ADD":
//       return [action.payload,...state]

//     case "DELETE":
//       return state.filter((_,index)=>index!==action.payload)

//     case "SET":
//       return action.payload

//     default:
//       return state
//   }
// }

const App = () => {
  const [data, setData] = useState([]);
  //const [data,dispatch]=useReducer(reducer,[])
  // function addData(value) {
  //   setData([...data, value]);
  //   console.log(e)
  // }
  // function handleDelete(index)
  // {
  //   // console.log(index)
  //   setData((oldData)=> oldData.filter((value, i) => i !== index))

  // }
  useEffect(()=>{
    fetch('https://69302962778bbf9e007018cb.mockapi.io/kushu')
      .then((response)=> response.json())
      .then((kushuData)=>{
        setData(kushuData)
        //dispatch({type: "SET", payload: kushuData})
      })
      .catch((error)=> console.error('Fetch error:', error))
  },[])
  
  function addData(item)
  {
    setData([item, ...data])
    //dispatch({type: "ADD",payload:item})
  }
  function handleDelete(index)
  {
    setData((oldData)=> oldData.filter((value, i) => i !== index))
    //dispatch({type: "DELETE", payload: index})
  }

  return (
    <>
    <MyContext.Provider value={{addData, data, handleDelete}}>
      {/* <Form addData={addData} data={data} handleDelete={handleDelete}/> */}
      <Form  />
    </MyContext.Provider>

    </>
  );
};

export default App;
