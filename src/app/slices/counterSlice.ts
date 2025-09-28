import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  count: number;
}

const initialState: InitialState = {
  count: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState:initialState,
  reducers: {
    addCount: (state: any) => {
      state.count += 1;
    },
    reduceCount: (state: any) => {
      state.count -= 1;
    },
  },
});

export const { addCount, reduceCount } = counterSlice.actions;
export default counterSlice.reducer;



