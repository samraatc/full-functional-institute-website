import { baseApi } from './baseApi';

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicSettings: build.query({
      query: () => '/settings/public',
      providesTags: ['Settings'],
    }),
    getAllSettings: build.query({
      query: () => '/settings',
      providesTags: ['Settings'],
    }),
    upsertSetting: build.mutation({
      query: ({ key, value, group }) => ({
        url: `/settings/${key}`,
        method: 'PUT',
        body: { value, group },
      }),
      invalidatesTags: ['Settings'],
    }),
  }),
});

export const {
  useGetPublicSettingsQuery,
  useGetAllSettingsQuery,
  useUpsertSettingMutation,
} = settingsApi;
