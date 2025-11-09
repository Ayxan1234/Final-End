import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAdmin: false,
  token: null,
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isAdmin = true;
      state.token = action.payload;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.isAdmin = false;
      state.token = null;
      state.error = action.payload;
    },
    logoutAdmin: (state) => {
      state.isAdmin = false;
      state.token = null;
    },
  },
});

export const { loginSuccess, loginFailure, logoutAdmin } = adminSlice.actions;
export default adminSlice.reducer;
