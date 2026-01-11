// import { useEffect } from "react"
// import React, { useState} from 'react'
// import axios from 'axios'

// const App = () => {
  
//   let [inputName, setInputName]= useState('')
//   let [email, setEmail]= useState('')
//   let [inputNum,setInputNum]=useState('')
//   let [pass,setPass]= useState('')
//   let [fetchData, setFetchData] = useState([])

//   useEffect(()=>{
//     axios.get('https://69302962778bbf9e007018cb.mockapi.io/kushu').then(res=> setFetchData(res.data))
//   },[fetchData])

//   let handleDelete = (id) => {
//   axios
//     .delete(`https://69302962778bbf9e007018cb.mockapi.io/kushu/${id}`)
//     .then(() => {
//       setFetchData(fetchData.filter(item => item.id !== id));
//     })
// };

//   let handleSubmit=(e)=>{
//     e.preventDefault()
//     if(inputName.length <2)
//     {
//       return alert("name should be more than 2 characters")
//     }
//     if(inputNum.length!==10)
//     {
//       return alert("phone number must be of 10 digits")
//     }
//     if(pass.length<8)
//     {
//       return alert("password must have minimum 8 digits")
//     }
//     // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8}$/;
//     // if (!passwordRegex.test(pass)) {
//     //   return alert("Password must be 8 characters and contain lowercase, uppercase & special character")
//     // }
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//     if (!emailRegex.test(email)) {
//       return alert("Enter a valid email")
//     }
//     let userData={
//       name: inputName,
//       email: email,
//       number: inputNum,
//       pass: pass
//     }
//     axios.post('https://69302962778bbf9e007018cb.mockapi.io/kushu',  userData)
//     .then(res => setFetchData([...fetchData, res.data]))


//   }
//   return (
//     <div className='border m-3 w-230 flex flex-col justify-center items-center bg-slate-100'>
//       <form action="" onSubmit={handleSubmit} className='flex flex-col w-70 m-3 justify-center items-center '>
//         <input name='inputName' value={inputName} onChange={(e)=>{setInputName(e.target.value)}} type="text" placeholder='enter your name' required className='border m-3 p-1 w-100' />
//         <input name='email' value={email} type="text" onChange={(e)=>{setEmail(e.target.value)}} placeholder='enter your email' required className='border m-1 p-1 w-100' />
//         <input name='inputNum' value={inputNum} type="tel" onChange={(e)=>{setInputNum(e.target.value)}} placeholder='enter your number' required className='border m-1 p-1 w-100' />
//         <input name='pass' value={pass} type="password" onChange={(e)=>{setPass(e.target.value)}} placeholder='enter your password' required className='border m-1 p-1 w-100' />
//         <input type="submit" className='border cursor-pointer bg-blue-500 hover:bg-blue-600 p-2' />

//       </form>
//       <div>
//         {fetchData.map((item, index) => (
//         <div key={index} className='border w-200 mb-2 flex justify-evenly'>
//         <div>Name: {item.name}</div>
//         <div>Email: {item.email}</div>
//         <div>Phone: {item.number}</div>
//         <div>Password: {item.pass}</div>
//         <div>
//           <button  className="border bg-blue-500">Edit</button>
//           <button onClick={()=>handleDelete(item.id)} className="border bg-red-500">Delete</button>
//         </div>
//     </div>
// ))}
//       </div>
//     </div>
//   )
// }

// export default App

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const App = () => {
//   const [inputName, setInputName] = useState("");
//   const [email, setEmail] = useState("");
//   const [inputNum, setInputNum] = useState("");
//   const [pass, setPass] = useState("");
//   const [fetchData, setFetchData] = useState([]);
//   const [editId, setEditId] = useState(null);

//   // READ
//   useEffect(() => {
//     axios
//       .get("https://69302962778bbf9e007018cb.mockapi.io/kushu")
//       .then((res) => setFetchData(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   // DELETE
//   const handleDelete = (id) => {
//     axios
//       .delete(`https://69302962778bbf9e007018cb.mockapi.io/kushu/${id}`)
//       .then(() => {
//         setFetchData(fetchData.filter((item) => item.id !== id));
//       });
//   };

//   // CREATE + UPDATE
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (inputName.length < 2) return alert("Name must be at least 2 characters");
//     if (inputNum.length !== 10) return alert("Phone must be 10 digits");
//     if (pass.length < 8) return alert("Password must be minimum 8 characters");

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) return alert("Invalid email");

//     const userData = {
//       name: inputName,
//       email: email,
//       number: inputNum,
//       pass: pass,
//     };

//     // UPDATE
//     if (editId) {
//       axios
//         .put(
//           `https://69302962778bbf9e007018cb.mockapi.io/kushu/${editId}`,
//           userData
//         )
//         .then((res) => {
//           setFetchData(
//             fetchData.map((item) =>
//               item.id === editId ? res.data : item
//             )
//           );
//           resetForm();
//         });
//     }
//     // CREATE
//     else {
//       axios
//         .post("https://69302962778bbf9e007018cb.mockapi.io/kushu", userData)
//         .then((res) => {
//           setFetchData([...fetchData, res.data]);
//           resetForm();
//         });
//     }
//   };

//   if(itemId)
//   {

//   }

//   // RESET FORM
//   const resetForm = () => {
//     setInputName("");
//     setEmail("");
//     setInputNum("");
//     setPass("");
//     setEditId(null);
//   };

//   return (
//     <div className="border m-3 flex flex-col items-center bg-slate-100">
//       {/* FORM */}
//       <form
//         onSubmit={handleSubmit}
//         className="flex flex-col w-80 m-3 p-3 bg-white shadow"
//       >
//         <input
//           value={inputName}
//           onChange={(e) => setInputName(e.target.value)}
//           placeholder="Enter name"
//           className="border p-2 mb-2"
//         />

//         <input
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Enter email"
//           className="border p-2 mb-2"
//         />

//         <input
//           value={inputNum}
//           onChange={(e) => setInputNum(e.target.value)}
//           placeholder="Enter phone"
//           className="border p-2 mb-2"
//         />

//         <input
//           type="password"
//           value={pass}
//           onChange={(e) => setPass(e.target.value)}
//           placeholder="Enter password"
//           className="border p-2 mb-2"
//         />

//         <input
//           type="submit"
//           value={editId ? "Update" : "Submit"}
//           className="border p-2 bg-blue-500 text-white cursor-pointer"
//         />
//       </form>
//       <div className="flex justify-end ">
//         <input type="text" placeholder="search user here..." className="border m-2 bg-white p-2 w-[310px] " />
//         <button className="border m-2 p-2 bg-blue-500 cursor-pointer hover:bg-blue-600">Search</button>
//       </div>

//       {/* LIST */}
//       <div>
//         {fetchData.map((item) => (
//           <div
//             key={item.id}
//             className="border w-[700px] mb-2 p-2 flex justify-between bg-white"
//           >
//             <div>Name: {item.name}</div>
//             <div>Email: {item.email}</div>
//             <div>Phone: {item.number}</div>

//             <div className="flex gap-2">
//               <button
//                 className="border px-2 bg-blue-500 text-white"
//                 onClick={() => {
//                   setEditId(item.id);
//                   setInputName(item.name);
//                   setEmail(item.email);
//                   setInputNum(item.number);
//                   setPass(item.pass);
//                 }}
//               >
//                 Edit
//               </button>

//               <button
//                 className="border px-2 bg-red-500 text-white"
//                 onClick={() => handleDelete(item.id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [inputName, setInputName] = useState("");
  const [email, setEmail] = useState("");
  const [inputNum, setInputNum] = useState("");
  const [pass, setPass] = useState("");

  const [fetchData, setFetchData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [editId, setEditId] = useState(null);
  const [searchText, setSearchText] = useState("");

  // READ
  useEffect(() => {
    axios
      .get("https://69302962778bbf9e007018cb.mockapi.io/kushu")
      .then((res) => {
        setFetchData(res.data);
        setFilteredData(res.data); // initially show all
      });
  }, []);

  // DELETE
  const handleDelete = (id) => {
    axios
      .delete(`https://69302962778bbf9e007018cb.mockapi.io/kushu/${id}`)
      .then(() => {
        const updated = fetchData.filter((item) => item.id !== id);
        setFetchData(updated);
        setFilteredData(updated);
      });
  };

  // CREATE + UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputName.length < 2) return alert("Name must be at least 2 characters");
    if (inputNum.length !== 10) return alert("Phone must be 10 digits");
    if (pass.length < 8) return alert("Password must be minimum 8 characters");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return alert("Invalid email");

    const userData = {
      name: inputName,
      email: email,
      number: inputNum,
      pass: pass,
    };

    // UPDATE
    if (editId) {
      axios
        .put(
          `https://69302962778bbf9e007018cb.mockapi.io/kushu/${editId}`,
          userData
        )
        .then((res) => {
          const updated = fetchData.map((item) =>
            item.id === editId ? res.data : item
          );
          setFetchData(updated);
          setFilteredData(updated);
          resetForm();
        });
    }
    // CREATE
    else {
      axios
        .post("https://69302962778bbf9e007018cb.mockapi.io/kushu", userData)
        .then((res) => {
          const updated = [...fetchData, res.data];
          setFetchData(updated);
          setFilteredData(updated);
          resetForm();
        });
    }
  };

  // SEARCH BUTTON LOGIC
  const handleSearch = () => {
    const result = fetchData.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredData(result);
  };

  // RESET FORM
  const resetForm = () => {
    setInputName("");
    setEmail("");
    setInputNum("");
    setPass("");
    setEditId(null);
  };

  return (
    <div className="border m-3 flex flex-col items-center bg-slate-100">

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-80 m-3 p-3 bg-white shadow"
      >
        <input
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Enter name"
          className="border p-2 mb-2"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          className="border p-2 mb-2"
        />

        <input
          value={inputNum}
          onChange={(e) => setInputNum(e.target.value)}
          placeholder="Enter phone"
          className="border p-2 mb-2"
        />

        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Enter password"
          className="border p-2 mb-2"
        />

        <input
          type="submit"
          value={editId ? "Update" : "Submit"}
          className="border p-2 bg-blue-500 text-white cursor-pointer"
        />
      </form>

      {/* SEARCH */}
      <div className="flex justify-end">
        <input
          type="text"
          placeholder="search user here..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border m-2 bg-white p-2 w-[310px]"
        />
        <button
          onClick={handleSearch}
          className="border m-2 p-2 bg-blue-500 text-white hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {/* LIST */}
      <div>
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="border w-[700px] mb-2 p-2 flex justify-between bg-white"
          >
            <div>Name: {item.name}</div>
            <div>Email: {item.email}</div>
            <div>Phone: {item.number}</div>

            <div className="flex gap-2">
              <button
                className="border px-2 bg-blue-500 text-white"
                onClick={() => {
                  setEditId(item.id);
                  setInputName(item.name);
                  setEmail(item.email);
                  setInputNum(item.number);
                  setPass(item.pass);
                }}
              >
                Edit
              </button>

              <button
                className="border px-2 bg-red-500 text-white"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;

//use search button on clicking search button let search=FetchData.filter(()=>i.name==)

//let newData= fetchData.filter((item,index)=>item.name.toLowerCase().includes(search))
