'use client'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const loginUser = createAsyncThunk(
  'login/loginUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        'https://678536e71ec630ca33a7b680.mockapi.io/product'
      )

      const user = response.data.find(
        (u) =>
          u.email === userData.email &&
          u.password === userData.password
      )

      if (user) {
        localStorage.setItem('user', JSON.stringify(user.id))
        return user
      } else {
        return rejectWithValue('Email və ya şifrə yanlışdır ❌')
      }
    } catch (error) {
      return rejectWithValue('Server xətası baş verdi 😕')
    }
  }
)

const formLoginSlice = createSlice({
  name: 'login',
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null
      localStorage.removeItem('user')
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { logout } = formLoginSlice.actions
export default formLoginSlice.reducer
