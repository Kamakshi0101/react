// import { createSlice } from "@reduxjs/toolkit";

// const formSlice = createSlice({
//   name: "form",
//   initialState: {
//     name: "",
//     email: "",
//     password: "",
//     submittedData: [],     // ARRAY
//     editingIndex: null,    // which entry is being edited
//   },
//   reducers: {
//     updateForm: (state, action) => {
//       const { field, value } = action.payload;
//       state[field] = value;
//     },

//     submitForm: (state) => {
//       if (state.editingIndex === null) {
//         // ADD NEW ENTRY
//         state.submittedData.push({
//           name: state.name,
//           email: state.email,
//           password: state.password,
//         });
//       } else {
//         // UPDATE EXISTING ENTRY
//         state.submittedData[state.editingIndex] = {
//           name: state.name,
//           email: state.email,
//           password: state.password,
//         };
//         state.editingIndex = null;
//       }

//       // clear inputs after submit
//       state.name = "";
//       state.email = "";
//       state.password = "";
//     },

//     editForm: (state, action) => {
//       const index = action.payload;
//       const entry = state.submittedData[index];

//       state.name = entry.name;
//       state.email = entry.email;
//       state.password = entry.password;
//       state.editingIndex = index;
//     },

//     resetForm: (state) => {
//       state.name = "";
//       state.email = "";
//       state.password = "";
//       state.editingIndex = null;
//     },
//   },
// });

// export const { updateForm, submitForm, editForm, resetForm } =
//   formSlice.actions;

// export default formSlice.reducer;
import { createSlice, nanoid } from "@reduxjs/toolkit";

const formSlice = createSlice({
  name: "form",
  initialState: {
    fields: [
      { id: nanoid(), value: "" }
    ],
  },

  reducers: {
    addField: (state) => {
      state.fields.push({ id: nanoid(), value: "" });
    },

    updateField: (state, action) => {
      const { id, value } = action.payload;
      const field = state.fields.find(f => f.id === id);
      if (field) field.value = value;
    },

    removeField: (state, action) => {
      state.fields = state.fields.filter(f => f.id !== action.payload);
    },
  },
});

export const { addField, updateField, removeField } = formSlice.actions;
export default formSlice.reducer;
