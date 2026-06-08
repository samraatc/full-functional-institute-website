// All admin API endpoints in one file for simplicity
import { baseApi } from './baseApi';

export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // ── Auth ──
    login:   build.mutation({ query: (body) => ({ url: '/auth/login',  method: 'POST', body }) }),
    logout:  build.mutation({ query: ()     => ({ url: '/auth/logout', method: 'POST' }) }),

    // ── Courses ──
    getCourses:    build.query({ query: (p={}) => ({ url: '/courses', params: p }), providesTags: ['Course'] }),
    createCourse:  build.mutation({ query: (body)   => ({ url: '/courses', method: 'POST', body }), invalidatesTags: ['Course'] }),
    updateCourse:  build.mutation({ query: ({ id, body }) => ({ url: `/courses/${id}`, method: 'PUT', body }), invalidatesTags: ['Course'] }),
    toggleCourse:  build.mutation({ query: (id)     => ({ url: `/courses/${id}/toggle`, method: 'PATCH' }), invalidatesTags: ['Course'] }),
    deleteCourse:  build.mutation({ query: (id)     => ({ url: `/courses/${id}`, method: 'DELETE' }), invalidatesTags: ['Course'] }),

    // ── Admissions ──
    getAdmissions:          build.query({ query: (p={}) => ({ url: '/admissions', params: p }), providesTags: ['Admission'] }),
    updateAdmissionStatus:  build.mutation({ query: ({id,...b}) => ({ url: `/admissions/${id}/status`, method: 'PATCH', body: b }), invalidatesTags: ['Admission'] }),

    // ── Certificates ──
    getCertificates:    build.query({ query: (p={}) => ({ url: '/certificates', params: p }), providesTags: ['Certificate'] }),
    issueCertificate:   build.mutation({ query: (b) => ({ url: '/certificates', method: 'POST', body: b }), invalidatesTags: ['Certificate'] }),
    revokeCertificate:  build.mutation({ query: ({id,...b}) => ({ url: `/certificates/${id}/revoke`, method: 'PATCH', body: b }), invalidatesTags: ['Certificate'] }),

    // ── Blogs ── (create/update send FormData to support thumbnail upload)
    getBlogs:       build.query({ query: (p={}) => ({ url: '/blogs', params: p }), providesTags: ['Blog'] }),
    createBlog:     build.mutation({ query: (body) => ({ url: '/blogs', method: 'POST', body }), invalidatesTags: ['Blog'] }),
    updateBlog:     build.mutation({ query: ({ id, body }) => ({ url: `/blogs/${id}`, method: 'PUT', body }), invalidatesTags: ['Blog'] }),
    togglePublish:  build.mutation({ query: (id) => ({ url: `/blogs/${id}/publish`, method: 'PATCH' }), invalidatesTags: ['Blog'] }),
    deleteBlog:     build.mutation({ query: (id) => ({ url: `/blogs/${id}`, method: 'DELETE' }), invalidatesTags: ['Blog'] }),

    // ── Contacts ──
    getContacts:          build.query({ query: (p={}) => ({ url: '/contacts', params: p }), providesTags: ['Contact'] }),
    updateContactStatus:  build.mutation({ query: ({id,status}) => ({ url: `/contacts/${id}/status`, method: 'PATCH', body: {status} }), invalidatesTags: ['Contact'] }),

    // ── Gallery ──
    getGallery:      build.query({ query: (p={}) => ({ url: '/gallery', params: p }), providesTags: ['Gallery'] }),
    uploadImage:     build.mutation({ query: (fd)  => ({ url: '/gallery', method: 'POST', body: fd }), invalidatesTags: ['Gallery'] }),
    updateGallery:   build.mutation({ query: ({ id, body }) => ({ url: `/gallery/${id}`, method: 'PATCH', body }), invalidatesTags: ['Gallery'] }),
    deleteGallery:   build.mutation({ query: (id)  => ({ url: `/gallery/${id}`, method: 'DELETE' }), invalidatesTags: ['Gallery'] }),

    // ── Franchise ──
    getFranchises:      build.query({ query: (p={}) => ({ url: '/franchise', params: p }), providesTags: ['Franchise'] }),
    approveFranchise:   build.mutation({ query: (id) => ({ url: `/franchise/${id}/approve`, method: 'PATCH' }), invalidatesTags: ['Franchise'] }),

    // ── Placements ── (create/update send FormData to support photo upload)
    getPlacements:    build.query({ query: (p={}) => ({ url: '/placements', params: p }), providesTags: ['Placement'] }),
    createPlacement:  build.mutation({ query: (fd) => ({ url: '/placements', method: 'POST', body: fd }), invalidatesTags: ['Placement'] }),
    updatePlacement:  build.mutation({ query: ({ id, body }) => ({ url: `/placements/${id}`, method: 'PUT', body }), invalidatesTags: ['Placement'] }),
    deletePlacement:  build.mutation({ query: (id) => ({ url: `/placements/${id}`, method: 'DELETE' }), invalidatesTags: ['Placement'] }),

    // ── Testimonials ── (create/update send FormData to support photo upload)
    getTestimonials:    build.query({ query: () => '/testimonials', providesTags: ['Testimonial'] }),
    createTestimonial:  build.mutation({ query: (fd) => ({ url: '/testimonials', method: 'POST', body: fd }), invalidatesTags: ['Testimonial'] }),
    updateTestimonial:  build.mutation({ query: ({ id, body }) => ({ url: `/testimonials/${id}`, method: 'PATCH', body }), invalidatesTags: ['Testimonial'] }),

    // ── Careers ──
    getAllCareers:   build.query({ query: () => '/careers/all', providesTags: ['Career'] }),
    createCareer:   build.mutation({ query: (b) => ({ url: '/careers', method: 'POST', body: b }), invalidatesTags: ['Career'] }),
    updateCareer:   build.mutation({ query: ({id,...b}) => ({ url: `/careers/${id}`, method: 'PUT', body: b }), invalidatesTags: ['Career'] }),

    // ── Collaborations ──
    getCollaborations:    build.query({ query: () => '/collaborations/all', providesTags: ['Collaboration'] }),
    createCollaboration:  build.mutation({ query: (fd) => ({ url: '/collaborations', method: 'POST', body: fd }), invalidatesTags: ['Collaboration'] }),
    updateCollaboration:  build.mutation({ query: ({ id, body }) => ({ url: `/collaborations/${id}`, method: 'PUT', body }), invalidatesTags: ['Collaboration'] }),
    deleteCollaboration:  build.mutation({ query: (id) => ({ url: `/collaborations/${id}`, method: 'DELETE' }), invalidatesTags: ['Collaboration'] }),

    // ── Settings ──
    getAllSettings:  build.query({ query: () => '/settings', providesTags: ['Settings'] }),
    upsertSetting:  build.mutation({ query: ({key,...b}) => ({ url: `/settings/${key}`, method: 'PUT', body: b }), invalidatesTags: ['Settings'] }),
    uploadSettingImage: build.mutation({ query: (fd) => ({ url: '/settings/upload', method: 'POST', body: fd }) }),
  }),
  overrideExisting: false,
});

export const {
  useLoginMutation, useLogoutMutation,
  useGetCoursesQuery, useCreateCourseMutation, useUpdateCourseMutation, useToggleCourseMutation, useDeleteCourseMutation,
  useGetAdmissionsQuery, useUpdateAdmissionStatusMutation,
  useGetCertificatesQuery, useIssueCertificateMutation, useRevokeCertificateMutation,
  useGetBlogsQuery, useCreateBlogMutation, useUpdateBlogMutation, useTogglePublishMutation, useDeleteBlogMutation,
  useGetContactsQuery, useUpdateContactStatusMutation,
  useGetGalleryQuery, useUploadImageMutation, useUpdateGalleryMutation, useDeleteGalleryMutation,
  useGetFranchisesQuery, useApproveFranchiseMutation,
  useGetPlacementsQuery, useCreatePlacementMutation, useUpdatePlacementMutation, useDeletePlacementMutation,
  useGetTestimonialsQuery, useCreateTestimonialMutation, useUpdateTestimonialMutation,
  useGetAllCareersQuery, useCreateCareerMutation, useUpdateCareerMutation,
  useGetAllSettingsQuery, useUpsertSettingMutation, useUploadSettingImageMutation,
  useGetCollaborationsQuery, useCreateCollaborationMutation, useUpdateCollaborationMutation, useDeleteCollaborationMutation,
} = adminApi;
