import { createSlice } from "@reduxjs/toolkit";

const FormSlice = createSlice({
    name : "form",
    initialState : {
        name : "",
        email : "",
        password : "",
        submittedData : null
    },
    reducers : {
        updateForm: (state, action) => {
            const { field, value } = action.payload;
            state[field] = value;
        },
        submitForm: (state) => {
            state.submittedData = {
                name: state.name,
                email: state.email,
                password: state.password
            };
        },
        resetForm: (state) => {
            state.name = "";
            state.email = "";
            state.password = "";
            state.submittedData = null;
        }
    }
})
export const { updateForm, submitForm, resetForm } = FormSlice.actions;
export default FormSlice.reducer;