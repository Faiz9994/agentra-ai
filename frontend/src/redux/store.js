import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import agentReducer from './agentSlice'

export const store = configureStore({
  reducer: {
    // Manages authenticated user state (userData)
    user: userReducer,

    // Manages AI agents list, selected agent, and loading states
    agent: agentReducer,
  },
})