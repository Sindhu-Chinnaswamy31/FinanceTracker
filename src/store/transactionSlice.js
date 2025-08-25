// transactionSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../utils/api'

// Fetch Transactions
export const fetchTransactions = createAsyncThunk(
  'tx/fetch',
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    const { data } = await api.get('/transactions', {
      headers: { Authorization: `Bearer ${token}` }
    })
    return data
  }
)

// Add Transaction
export const addTransaction = createAsyncThunk(
  'tx/add',
  async (body, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    const { data } = await api.post('/transactions', body, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return data
  }
)

// Update Transaction
export const updateTransaction = createAsyncThunk(
  'tx/update',
  async ({ id, body }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    const { data } = await api.put(`/transactions/${id}`, body, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return data
  }
)

// Delete Transaction
export const deleteTransaction = createAsyncThunk(
  'tx/delete',
  async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    await api.delete(`/transactions/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return id
  }
)

const slice = createSlice({
  name: 'transactions',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTransactions.pending, state => { state.loading = true })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const i = state.items.findIndex(x => x._id === action.payload._id)
        if (i >= 0) state.items[i] = action.payload
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(x => x._id !== action.payload)
      })
  }
})

export default slice.reducer
