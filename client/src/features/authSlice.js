import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user:        null,
  accessToken: null,
  isLoggedIn:  false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, { payload }) {
      state.user        = payload.user;
      state.accessToken = payload.accessToken;
      state.isLoggedIn  = true;
    },
    clearCredentials(state) {
      state.user        = null;
      state.accessToken = null;
      state.isLoggedIn  = false;
    },
    setAccessToken(state, { payload }) {
      state.accessToken = payload;
    },
  },
});

export const { setCredentials, clearCredentials, setAccessToken } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectCurrentUser  = (state) => state.auth.user;
export const selectAccessToken  = (state) => state.auth.accessToken;
export const selectIsLoggedIn   = (state) => state.auth.isLoggedIn;
