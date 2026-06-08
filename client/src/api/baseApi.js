import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { setAccessToken, clearCredentials } from '../features/authSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

// Re-auth wrapper: on 401 try to refresh token once
const baseQueryWithReauth = async (args, api, extra) => {
  let result = await baseQuery(args, api, extra);

  if (result?.error?.status === 401) {
    const refreshResult = await baseQuery(
      { url: '/auth/refresh', method: 'POST' },
      api,
      extra
    );
    if (refreshResult?.data?.data?.accessToken) {
      api.dispatch(setAccessToken(refreshResult.data.data.accessToken));
      result = await baseQuery(args, api, extra);
    } else {
      api.dispatch(clearCredentials());
    }
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery:   baseQueryWithReauth,
  tagTypes:    ['Course', 'Admission', 'Certificate', 'Blog', 'Contact',
                'Gallery', 'Franchise', 'Placement', 'Testimonial',
                'Career', 'Settings', 'Collaboration'],
  endpoints:   () => ({}),
});
