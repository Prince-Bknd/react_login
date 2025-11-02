import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { api } from '@/lib/api';
import { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '@/types/api';

export type AuthState = {
  token: string | null;
  user: LoginResponse['user'] | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
};

const initialState: AuthState = {
  token: typeof localStorage !== 'undefined' ? localStorage.getItem('auth_token') : null,
  user: null,
  status: 'idle',
  error: null,
};

export const loginThunk = createAsyncThunk<LoginResponse, LoginRequest, { rejectValue: string }>(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post<LoginResponse>('/api/auth/login', payload);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.error || 'Login failed');
    }
  }
);

export const registerThunk = createAsyncThunk<RegisterResponse, RegisterRequest, { rejectValue: string }>(
  'auth/register',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post<RegisterResponse>('/api/auth/register', payload);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.error || 'Registration failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signOut(state) {
      state.token = null;
      state.user = null;
      if (typeof localStorage !== 'undefined') localStorage.removeItem('auth_token');
    },
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      if (typeof localStorage !== 'undefined') localStorage.setItem('auth_token', action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload.token;
        state.user = action.payload.user;
        if (typeof localStorage !== 'undefined') localStorage.setItem('auth_token', action.payload.token);
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      })
      .addCase(registerThunk.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload.token;
        state.user = action.payload.user;
        if (typeof localStorage !== 'undefined') localStorage.setItem('auth_token', action.payload.token);
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Registration failed';
      });
  },
});

export const { signOut, setToken } = authSlice.actions;
export default authSlice.reducer;




