'use client';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  Data: [],
};

export const getApi = createAsyncThunk('product/getApi', async (_, thunkAPI) => {
  try {
    const { data } = await axios.get('https://678536e71ec630ca33a7b680.mockapi.io/person');
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getApi.fulfilled, (state, action) => {
      state.Data = action.payload;
    });
  },
});

export default productSlice.reducer;
