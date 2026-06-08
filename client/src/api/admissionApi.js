import { baseApi } from './baseApi';

export const admissionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    submitAdmission: build.mutation({
      query: (formData) => ({ url: '/admissions', method: 'POST', body: formData }),
      invalidatesTags: ['Admission'],
    }),
    verifyAdmission: build.query({
      query: (regNo) => `/admissions/verify/${regNo}`,
    }),
    getAdmissions: build.query({
      query: (params = {}) => ({ url: '/admissions', params }),
      providesTags: ['Admission'],
    }),
    updateAdmissionStatus: build.mutation({
      query: ({ id, ...body }) => ({ url: `/admissions/${id}/status`, method: 'PATCH', body }),
      invalidatesTags: ['Admission'],
    }),
  }),
});

export const {
  useSubmitAdmissionMutation,
  useVerifyAdmissionQuery,
  useGetAdmissionsQuery,
  useUpdateAdmissionStatusMutation,
} = admissionApi;
