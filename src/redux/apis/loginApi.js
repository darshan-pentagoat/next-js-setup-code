import { apiSlice } from "../apiSlice"

const loginApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLoginDeatils: builder.query({
      query: () => {
        return {
          url: '/users',
        }
      }, providesTags: ['User']
    })
  })
})

export const { useGetLoginDeatilsQuery } = loginApi