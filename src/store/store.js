import { configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import transactions from './transactionSlice'

const store = configureStore({
  reducer: { auth, transactions }
})

export default store
