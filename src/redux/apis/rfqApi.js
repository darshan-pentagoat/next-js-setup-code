import { apiSlice } from "../apiSlice"

const rfqApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRfq: builder.query({
      query: () => {
        return {
          url: '/posts'
        }
      },
    })
  })
})