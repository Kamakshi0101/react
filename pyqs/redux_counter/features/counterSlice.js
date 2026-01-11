// import {createSlice} from "@reduxjs/toolkit"

// const counterSlice= createSlice({
//     name:"counter",
//     initialState:{
//         value:0
//     },
//     reducers:{
//         increment: (state)=>{
//             state.value= state.value+1
//         },
//         decrement: (state)=>{
//             state.value-1
//         },
//         incrementByAmount:(state,action)=>
//         {
//             state.value= state.value+action.payload
//         }
//     }
// })
// export const {increment,decrement, incrementByAmount}= counterSlice.actions
// export default counterSlice.reducer

import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",

  initialState: {
    value: 0,
    amount: 1,   
  },

  reducers: {
    setAmount: (state, action) => {
      state.amount = action.payload;
    },

    increment: (state) => {
      state.value += state.amount;
    },

    decrement: (state) => {
      state.value -= state.amount;
    },
  },
});

export const { increment, decrement, setAmount } = counterSlice.actions;
export default counterSlice.reducer;
