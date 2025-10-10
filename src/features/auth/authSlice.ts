// src/features/authSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axios, { AxiosError } from 'axios'

interface User {
  username: string
  email: string
}

interface AuthTokens {
  access: string
  refresh: string
  user: User
}

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  accessToken: localStorage.getItem('accessToken'),
  refreshToken: localStorage.getItem('refreshToken'),
  loading: false,
  error: null,
}

// ✅ Typed helper to extract error message
const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ detail?: string }>
    return axiosError.response?.data?.detail || axiosError.message
  }
  if (error instanceof Error) return error.message
  return String(error)
}

// ✅ Register User
export const registerUser = createAsyncThunk<
  void, // Return type
  { username: string; email: string; password: string }, // Argument type
  { rejectValue: string } // Error type
>('auth/register', async (data, thunkAPI) => {
  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register/`, data)
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error))
  }
})

// ✅ Login User
export const loginUser = createAsyncThunk<
  AuthTokens, // Return type
  { username: string; password: string }, // Argument type
  { rejectValue: string } // Error type
>('auth/login', async (data, thunkAPI) => {
  try {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login/`, data)
    return res.data as AuthTokens
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error))
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.accessToken = null
      state.refreshToken = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Registration failed'
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<AuthTokens>) => {
        state.loading = false
        state.user = action.payload.user
        state.accessToken = action.payload.access
        state.refreshToken = action.payload.refresh
        localStorage.setItem('accessToken', action.payload.access)
        localStorage.setItem('refreshToken', action.payload.refresh)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Login failed'
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
