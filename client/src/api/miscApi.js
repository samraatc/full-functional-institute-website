import { baseApi } from './baseApi';

// Combines: testimonials, gallery, placements, contacts, franchise, careers

export const miscApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Testimonials
    getTestimonials: build.query({
      query: () => '/testimonials',
      providesTags: ['Testimonial'],
    }),

    // Gallery
    getGallery: build.query({
      query: (params = {}) => ({ url: '/gallery', params }),
      providesTags: ['Gallery'],
    }),
    uploadGalleryImage: build.mutation({
      query: (formData) => ({ url: '/gallery', method: 'POST', body: formData }),
      invalidatesTags: ['Gallery'],
    }),
    deleteGalleryItem: build.mutation({
      query: (id) => ({ url: `/gallery/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Gallery'],
    }),

    // Placements
    getPlacements: build.query({
      query: (params = {}) => ({ url: '/placements', params }),
      providesTags: ['Placement'],
    }),

    // Contacts
    submitContact: build.mutation({
      query: (body) => ({ url: '/contacts', method: 'POST', body }),
    }),
    getContacts: build.query({
      query: (params = {}) => ({ url: '/contacts', params }),
      providesTags: ['Contact'],
    }),
    updateContactStatus: build.mutation({
      query: ({ id, status }) => ({ url: `/contacts/${id}/status`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Contact'],
    }),

    // Franchise
    applyFranchise: build.mutation({
      query: (body) => ({ url: '/franchise/apply', method: 'POST', body }),
    }),
    getFranchiseCentres: build.query({
      query: () => '/franchise/centres',
      providesTags: ['Franchise'],
    }),

    // Collaborations
    getCollaborations: build.query({ query: () => '/collaborations', providesTags: ['Collaboration'] }),

    // Careers
    getCareers: build.query({
      query: () => '/careers',
      providesTags: ['Career'],
    }),
    applyCareer: build.mutation({
      query: ({ id, ...formData }) => ({ url: `/careers/${id}/apply`, method: 'POST', body: formData }),
    }),
  }),
});

export const {
  useGetTestimonialsQuery,
  useGetGalleryQuery,
  useUploadGalleryImageMutation,
  useDeleteGalleryItemMutation,
  useGetPlacementsQuery,
  useSubmitContactMutation,
  useGetContactsQuery,
  useUpdateContactStatusMutation,
  useApplyFranchiseMutation,
  useGetFranchiseCentresQuery,
  useGetCareersQuery,
  useApplyCareerMutation,
  useGetCollaborationsQuery,
} = miscApi;
