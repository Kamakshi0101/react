import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateForm, submitForm, resetForm } from "./FormSlice";

const Form = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.Form);
  const submitted = useSelector((state) => state.Form.submittedData);

  const handleChange = (e) => {
    dispatch(
      updateForm({
        field: e.target.name,
        value: e.target.value,
      })
    );
  };

  return (
    <div>
      <h2>Redux Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={() => dispatch(submitForm())}>Submit</button>
      <button onClick={() => dispatch(resetForm())}>Reset</button>

      <br /><br />

      {submitted && (
        <pre>{JSON.stringify(submitted, null, 2)}</pre>
//         <div>
//     <p><b>Name:</b> {submitted.name}</p>
//     <p><b>Email:</b> {submitted.email}</p>
//     <p><b>Password:</b> {submitted.password}</p>
//   </div>
      )}
    </div>
  );
};

export default Form;
