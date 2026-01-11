import formReducer from "../features/formSlice"
import {configureStore} from "@reduxjs/toolkit"

export const store= configureStore({
    reducer:{
        form: formReducer
    }
})