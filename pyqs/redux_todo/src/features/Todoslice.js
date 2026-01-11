import {createSlice} from '@reduxjs/toolkit'
const Todoslice= createSlice({
    name:'todo',
    initialState:{
        todos:[]
    },
    reducers:{
        todoAdded:(state,action)=>{
            state.todos.push({
                text:action.payload,
                completed:false
            })
        },
        todoToggled:(state,action)=>{
            state.todos[action.payload].completed=!state.todos[action.payload].completed
        },
        todoDeleted:(state,action)=>{
            state.todos.splice(action.payload,1)
        }
    }
})
export const {todoAdded,todoDeleted,todoToggled}=Todoslice.actions
export default Todoslice.reducer