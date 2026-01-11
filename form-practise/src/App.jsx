import React, { useState } from "react";
import Form from './components/Form'

const App = () => {
  const [data, setData] = useState([]);

  function addData(value) {
    setData([...data, value]);
    console.log(e)
  }
  function handleDelete(index)
  {
    // console.log(index)
    setData((oldData)=> oldData.filter((value, i) => i !== index))

  }

  return (
    <Form addData={addData} data={data} handleDelete={handleDelete}/>
  );
};

export default App;
