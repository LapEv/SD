import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { ObjectsState } from './interfaces'
import {
  changeObject,
  deleteObjects,
  getObjects,
  newObject,
} from 'api/index.api'

const initialState: ObjectsState = {
  objects: [],
  activeObject: '',
  isLoadingObjects: false,
  error: '',
}

const objectsThunks = [
  changeObject,
  deleteObjects,
  getObjects,
  newObject,
] as const

export const objectsSlice = createSlice({
  name: 'objects',
  initialState,
  reducers: {
    setActiveObject(state, { payload }: PayloadAction<string>) {
      state.activeObject = payload
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isFulfilled(...objectsThunks), (state, { payload }) => {
        state.objects = payload.data
        state.isLoadingObjects = false
        state.error = ''
      })
      .addMatcher(isPending(...objectsThunks), state => {
        state.isLoadingObjects = true
      })
      .addMatcher(isRejected(...objectsThunks), (state, { payload }) => {
        state.isLoadingObjects = false
        state.error = payload ?? ''
      })
  },
})

export const objectsReducer = objectsSlice.reducer
export const { setActiveObject } = objectsSlice.actions
