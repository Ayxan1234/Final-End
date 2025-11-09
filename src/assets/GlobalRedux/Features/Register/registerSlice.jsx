'use client'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const postUser = createAsyncThunk('register/postUser', async (userData) => {
  const response = await axios.post('https://678536e71ec630ca33a7b680.mockapi.io/product', userData)
  return response.data
})

const formRegisterSlice = createSlice({
  name: 'register',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postUser.pending, (state) => {
        state.loading = true
      })
      .addCase(postUser.fulfilled, (state, action) => {
        state.loading = false
        state.users.push(action.payload)
      })
      .addCase(postUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export default formRegisterSlice.reducer
