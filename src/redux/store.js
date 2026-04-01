import { configureStore } from '@reduxjs/toolkit'
import UserSlice from '@/redux/slices/userSlice'
import { createWrapper } from 'next-redux-wrapper';
import { apiSlice } from './apiSlice';

const makeStore = () => {

  const store = configureStore({
    reducer: {
      user: UserSlice,
      [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleWare) => getDefaultMiddleWare().concat(apiSlice.middleware)
  })

  return store;
}

export const storeWrapper = createWrapper(makeStore)

