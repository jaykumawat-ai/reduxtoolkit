import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/countSlice.js'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})

