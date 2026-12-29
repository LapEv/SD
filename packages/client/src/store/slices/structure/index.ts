import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { StructureState } from './interfaces'
import {
  getDepartments,
  getDivisions,
  newDepartment,
  newDivision,
  deleteDivision,
  deleteDepartment,
  changeNameDivision,
  changeNameDepartment,
  deleteUser,
  newUser,
} from 'api/index.api'

const initialState: StructureState = {
  divisions: [],
  departments: [],
  activeDivision: '',
  activeDepartment: '',
  isLoadingStructure: false,
  error: '',
}

// newUser/deleteUser возвращают с сервера обновлённый список дивизионов,
// поэтому обрабатываются вместе с дивизионными тханками.
const userAffectDivisionsThunks = [newUser, deleteUser] as const

const divisionsListThunks = [
  getDivisions,
  newDivision,
  deleteDivision,
  changeNameDivision,
  ...userAffectDivisionsThunks,
] as const

const departmentsListThunks = [
  getDepartments,
  newDepartment,
  deleteDepartment,
  changeNameDepartment,
] as const

const structureThunks = [
  ...divisionsListThunks,
  ...departmentsListThunks,
] as const

export const structureSlice = createSlice({
  name: 'structure',
  initialState,
  reducers: {
    setActiveDivision(state, { payload }: PayloadAction<string>) {
      state.activeDivision = payload
    },
    setActiveDepartment(state, { payload }: PayloadAction<string>) {
      state.activeDepartment = payload
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isFulfilled(...divisionsListThunks), (state, { payload }) => {
        state.divisions = payload.data
      })
      .addMatcher(
        isFulfilled(...departmentsListThunks),
        (state, { payload }) => {
          state.departments = payload.data
        },
      )
      .addMatcher(isFulfilled(...structureThunks), state => {
        state.isLoadingStructure = false
        state.error = ''
      })
      .addMatcher(isPending(...structureThunks), state => {
        state.isLoadingStructure = true
      })
      .addMatcher(isRejected(...structureThunks), (state, { payload }) => {
        state.isLoadingStructure = false
        state.error = payload ?? ''
      })
  },
})

export const structureReducer = structureSlice.reducer
export const { setActiveDivision, setActiveDepartment } = structureSlice.actions
