import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, accessToken: null, isLoggedIn: false },
  reducers: {
    setCredentials: (state, { payload }) => {
      state.user = payload.user; state.accessToken = payload.accessToken; state.isLoggedIn = true;
    },
    clearCredentials: (state) => {
      state.user = null; state.accessToken = null; state.isLoggedIn = false;
    },
    setAccessToken: (state, { payload }) => { state.accessToken = payload; },
  },
});
export const { setCredentials, clearCredentials, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
export const selectCurrentUser  = (s) => s.auth.user;
export const selectIsLoggedIn   = (s) => s.auth.isLoggedIn;
export const selectAccessToken  = (s) => s.auth.accessToken;
