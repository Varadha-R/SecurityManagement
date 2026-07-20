import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name:"Ajith"
}

const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        changeName:(state) => {
            state.name = "Vijay";
        },
    },
});

export const {changeName} = userSlice.actions;
export default userSlice.reducer
