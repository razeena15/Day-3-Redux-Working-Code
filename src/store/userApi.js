import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({

    // ── Activity 1 (Section 3): getUsers query ──────────────────────
    getUsers: builder.query({
      query: () => 'users',
      providesTags: ['Users'],       // marks this cache as 'Users' tag
    }),

    // ── Activity 3: getUserById query (takes an id argument) ────────
    getUserById: builder.query({
      query: (id) => `users/${id}`,  // id comes from the hook call: useGetUserByIdQuery(1)
    }),

    // ── Mutation section: addUser ────────────────────────────────────
    addUser: builder.mutation({
      query: (newUser) => ({
        url: 'users',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['Users'],    // after POST, marks Users cache stale → refetches getUsers
    }),

  }),
})

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useAddUserMutation,
} = userApi
