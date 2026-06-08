import { baseApi } from './baseApi';

export const courseApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCourses: build.query({
      query: (params = {}) => ({ url: '/courses', params }),
      providesTags: ['Course'],
    }),
    getCourseBySlug: build.query({
      query: (slug) => `/courses/${slug}`,
      providesTags: (r, e, slug) => [{ type: 'Course', id: slug }],
    }),
    createCourse: build.mutation({
      query: (body) => ({ url: '/courses', method: 'POST', body }),
      invalidatesTags: ['Course'],
    }),
    updateCourse: build.mutation({
      query: ({ id, ...body }) => ({ url: `/courses/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Course'],
    }),
    toggleCourse: build.mutation({
      query: (id) => ({ url: `/courses/${id}/toggle`, method: 'PATCH' }),
      invalidatesTags: ['Course'],
    }),
    deleteCourse: build.mutation({
      query: (id) => ({ url: `/courses/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Course'],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseBySlugQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useToggleCourseMutation,
  useDeleteCourseMutation,
} = courseApi;
