import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  messageValue: "Shubham",
};

export const messageSlice = createSlice({
  name: "lastMessage",
  initialState,
  reducers: {
    updateLastMessage: (state: any, action: PayloadAction<string>) => {
      state.messageValue = action.payload;
    },
  },
});

export const { updateLastMessage } = messageSlice.actions;
export default messageSlice.reducer;
