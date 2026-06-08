import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    mobileMenuOpen: false,
    theme: 'light',
  },
  reducers: {
    openMobileMenu:  (state) => { state.mobileMenuOpen = true; },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false; },
    toggleMobileMenu:(state) => { state.mobileMenuOpen = !state.mobileMenuOpen; },
  },
});

export const { openMobileMenu, closeMobileMenu, toggleMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;
