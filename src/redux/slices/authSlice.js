import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  user: null,
  isLoading: true,
  error: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.error = null
      localStorage.setItem("user", JSON.stringify(action.payload))
    },
    logout: (state) => {
      state.user = null
      localStorage.removeItem("user")
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    loadUserFromStorage: (state) => {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        state.user = JSON.parse(storedUser)
      }
      state.isLoading = false
    },
  },
})

export const { setUser, logout, setError, clearError, loadUserFromStorage } = authSlice.actions
export default authSlice.reducer
