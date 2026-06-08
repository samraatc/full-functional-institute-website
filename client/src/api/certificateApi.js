import { baseApi } from './baseApi';

export const certificateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    verifyCertificate: build.query({
      query: (certNo) => `/certificates/verify/${certNo}`,
    }),
    issueCertificate: build.mutation({
      query: (body) => ({ url: '/certificates', method: 'POST', body }),
      invalidatesTags: ['Certificate'],
    }),
    getCertificates: build.query({
      query: (params = {}) => ({ url: '/certificates', params }),
      providesTags: ['Certificate'],
    }),
    revokeCertificate: build.mutation({
      query: ({ id, ...body }) => ({ url: `/certificates/${id}/revoke`, method: 'PATCH', body }),
      invalidatesTags: ['Certificate'],
    }),
  }),
});

export const {
  useVerifyCertificateQuery,
  useIssueCertificateMutation,
  useGetCertificatesQuery,
  useRevokeCertificateMutation,
} = certificateApi;
