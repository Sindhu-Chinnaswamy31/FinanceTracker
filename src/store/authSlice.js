import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../utils/api'

const saved = JSON.parse(localStorage.getItem('auth') || 'null')

export const loginUser = createAsyncThunk('auth/login', async (body, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/login', body, {
      withCredentials: true
    })
    return data
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Login failed')
  }
})

export const registerUser = createAsyncThunk('auth/register', async (body, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/register', body, {
      withCredentials: true
    })
    return data
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Register failed')
  }
})

const slice = createSlice({
  name: 'auth',
  initialState: {
    user: saved?.user || null,
    token: saved?.token || null,
    loading: false,
    error: null
  },
  reducers: {
    logout(state){
      state.user = null
      state.token = null
      localStorage.removeItem('auth')
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, s => { s.loading = true; s.error = null })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false; s.user = a.payload.user; s.token = a.payload.token
        localStorage.setItem('auth', JSON.stringify(a.payload))
      })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(registerUser.pending, s => { s.loading = true; s.error = null })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.loading = false; s.user = a.payload.user; s.token = a.payload.token
        localStorage.setItem('auth', JSON.stringify(a.payload))
      })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.payload })
  }
})

export const { logout } = slice.actions
export default slice.reducer
