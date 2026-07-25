import { createSlice } from "@reduxjs/toolkit";

const colorToogleSlice = createSlice({
  name: "colortoggle",
  initialState: {
    themecolor: "#1C352D",
  },
  reducers: {
    colorchange: (state, action) => {
      state.themecolor = action.payload;
    },
  },
});

export const { colorchange } = colorToogleSlice.actions;

export default colorToogleSlice.reducer;