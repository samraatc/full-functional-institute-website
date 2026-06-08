import { baseApi } from './baseApi';

export const blogApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBlogs: build.query({
      query: (params = {}) => ({ url: '/blogs', params }),
      providesTags: ['Blog'],
    }),
    getBlogBySlug: build.query({
      query: (slug) => `/blogs/${slug}`,
      providesTags: (r, e, slug) => [{ type: 'Blog', id: slug }],
    }),
    createBlog: build.mutation({
      query: (formData) => ({ url: '/blogs', method: 'POST', body: formData }),
      invalidatesTags: ['Blog'],
    }),
    updateBlog: build.mutation({
      query: ({ id, ...formData }) => ({ url: `/blogs/${id}`, method: 'PUT', body: formData }),
      invalidatesTags: ['Blog'],
    }),
    togglePublish: build.mutation({
      query: (id) => ({ url: `/blogs/${id}/publish`, method: 'PATCH' }),
      invalidatesTags: ['Blog'],
    }),
    deleteBlog: build.mutation({
      query: (id) => ({ url: `/blogs/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Blog'],
    }),
  }),
});

export const {
  useGetBlogsQuery,
  useGetBlogBySlugQuery,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useTogglePublishMutation,
  useDeleteBlogMutation,
} = blogApi;
