import { createSlice } from "@reduxjs/toolkit";

const FormSlice = createSlice({
  name: "form",
  initialState: {
    name: "",
    email: "",
    password: "",
    errors: {
      name: "",
      email: "",
      password: "",
    },
  },
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;

      if (value.trim() === "") {
        state.errors[field] = `${field} is required`;
        return; // stop further validation
      }

      // NAME VALIDATION
      if (field === "name") {
        state.errors.name =
          value.trim().length < 2
            ? "Name must be at least 2 characters"
            : "";
      }

      // EMAIL VALIDATION
      if (field === "email") {
        state.errors.email = value.includes("@")
          ? ""
          : "Invalid email format";
      }

      // PASSWORD VALIDATION
      if (field === "password") {
        state.errors.password =
          value.length < 6
            ? "Password must be at least 6 characters"
            : "";
      }
    },
  },
});

export const { updateField } = FormSlice.actions;
export default FormSlice.reducer;
