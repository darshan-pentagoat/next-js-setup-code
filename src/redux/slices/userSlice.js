import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

const initialState = {
  name: '',
  designation: '',
  experience: 0
}

const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload
    },
    setDesignation: (state, action) => {
      state.designation = action.payload
    },
    setExperience: (state, action) => {
      state.experience = action.payload
    }
  }
})

export const { setName, setDesignation, setExperience } = userSlice.actions

export const selectName = (state) => state.user.name
export const selectDesignation = (state) => state.user.designation
export const selectExpericence = (state) => state.user.experience


export default userSlice.reducer