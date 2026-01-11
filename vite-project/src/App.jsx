// import React from 'react';
// import Navbar from './components/Navbar.jsx'
// import Cards from './components/Cards.jsx'
// const App= ()=>{
//   let data=[
//     {
//       url:"https://physicsworld.com/wp-content/uploads/2015/07/A.P.J_Abdul_Kalam.jpg",
//       title:"A.P.J. Abdul Kalam – The Missile Man of India",
//       desc:"From humble beginnings to becoming a celebrated scientist and President, A.P.J. Abdul Kalam’s life is a symbol of hard work, discipline, and dedication. His legacy lives on through his teachings and vision for a developed India."
//     },
//     {
//       url:"https://physicsworld.com/wp-content/uploads/2015/07/A.P.J_Abdul_Kalam.jpg",
//       title:"Ratan Tata – A Leader with a Heart",
//       desc:"Ratan Tata is a respected industrialist and former Chairman of the Tata Group, known for his visionary leadership and ethical business practices. He transformed the group into a global powerhouse while always prioritizing values over profits."
  
//     },
//     {
//       url:"https://i.pinimg.com/736x/80/8e/9c/808e9cd1f7dcb0ebfd135ec4d03d831b.jpg",
//       title:"Sardar Vallabhbhai Patel – The Iron Man of India",
//       desc:"Sardar Patel is well-known for the Post-independence unification of India. In 1947 when India got back her freedom, it was divided into 562 princely states and every state wanted self-independence. That was when Sardar Patel took the lead to unify all the states and made India, Indian Union."
//     },
//     {
//       url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKVJ3PXF53La1ibIVSo433tq-TWfQ3_9ZOaQ&s",
//       title:"Subhas Chandra Bose – The Revolutionary Leader",
//       desc:"Netaji Subhas Chandra Bose a true patriotic personality who fought for his motherland during the time of Independence. He was an Indian nationalist whose fierce patriotism earned him the title of hero in his home country- India"
//     }
//   ]

//   return (
//     <div>
//       <Navbar />
//       <Cards a={data}/>
//     </div>
//   )
// }
// export default App;

// import React, { useState } from "react";
//import Counter from "./components/counter.jsx";
// import ToDo from "./components/ToDo.jsx";

// function App() {
//   return (
//     <div>
//       <ToDo />
//     </div>
//   );
// }

// const App=()=>{
//   return(
//     <div>
//       <Counter />
//     </div>
//   )
// }

// function App()
// {
//   let [input, setInput]= useState();
//   return(
//     <>
//     <div className="border m-4 w-70">
//       <div>
//         <h1>TO DO</h1>
//       </div>
//       <div className="flex p-2 w-full">
//         <input type="text" className="border" onChange={(e)=>{setInput(e.target.value)}} />
//         <button className="border m-1 p-2 bg-blue-400 cursor-pointer hover:bg-blue-500">Add</button>
//       </div>
//       <h2>TO DO ITEMS</h2>
//       <div className="flex justify-evenly items-center p-4">
        
//         <span>{input}</span><button className="border bg-red-500 cursor-pointer hover:bg-red-600">delete</button>
//       </div>
//     </div>
      
//     </>
//   )
// }
import React, { useState } from "react";
import Form from './components/Form'
const App=()=>{
  let [data, setData]=useState([])
  function addData(e)
  {
    console.log(e)
  }
  return(
    <Form addData={addData} data={data}/>
  )
}

export default App;
