// import { useDispatch, useSelector } from "react-redux";
// import {
//   updateForm,
//   submitForm,
//   editForm,
//   resetForm,
// } from "./features/formSlice";

// const App = () => {
//   const dispatch = useDispatch();
//   const form = useSelector((state) => state.form);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(submitForm());
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) =>
//             dispatch(updateForm({ field: "name", value: e.target.value }))
//           }
//         />

//         <input
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) =>
//             dispatch(updateForm({ field: "email", value: e.target.value }))
//           }
//         />

//         <input
//           placeholder="Password"
//           type="password"
//           value={form.password}
//           onChange={(e) =>
//             dispatch(updateForm({ field: "password", value: e.target.value }))
//           }
//         />

//         <button type="submit">
//           {form.editingIndex !== null ? "Update" : "Submit"}
//         </button>

//         <button type="button" onClick={() => dispatch(resetForm())}>
//           Reset
//         </button>
//       </form>

//       <hr />

//       <h3>Submitted Entries</h3>
//       {form.submittedData.map((entry, index) => (
//         <div key={index}>
//           <p>Name: {entry.name}</p>
//           <p>Email: {entry.email}</p>
//           <p>Password: {entry.password}</p>

//           <button onClick={() => dispatch(editForm(index))}>
//             Edit
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default App;
import { useDispatch, useSelector } from "react-redux";
import { addField, updateField, removeField } from "./features/formSlice";

const App = () => {
  const fields = useSelector(state => state.form.fields);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dynamic Redux Form</h2>

      {fields.map(field => (
        <div key={field.id} style={{ marginBottom: "10px" }}>
          <input
            value={field.value}
            onChange={(e) =>
              dispatch(updateField({ id: field.id, value: e.target.value }))
            }
          />
          <button onClick={() => dispatch(removeField(field.id))}>
            ❌
          </button>
        </div>
      ))}

      <button onClick={() => dispatch(addField())}>
        Add Field
      </button>

      <h3>Form State (JSON)</h3>
      <pre>{JSON.stringify(fields, null, 2)}</pre>
    </div>
  );
};

export default App;
