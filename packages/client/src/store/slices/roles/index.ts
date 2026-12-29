import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { RolesState } from './interfaces'
import {
  deleteRoles,
  deleteRolesGroup,
  getRoles,
  getRolesGroup,
  newRole,
  newRolesGroup,
  changeRolesGroup,
  getRolesGroupNotRoles,
  changeNameRolesGroup,
  changeNameRole,
} from 'api/index.api'

const initialState: RolesState = {
  roles: [],
  rolesGroup: [],
  activeRolesGroup: '',
  isLoadingRoles: false,
  error: '',
}

const rolesListThunks = [
  deleteRoles,
  getRoles,
  newRole,
  changeNameRole,
] as const

const roleGroupListThunks = [
  deleteRolesGroup,
  getRolesGroup,
  newRolesGroup,
  changeRolesGroup,
  changeNameRolesGroup,
  getRolesGroupNotRoles,
] as const

const rolesThunks = [...rolesListThunks, ...roleGroupListThunks] as const

export const rolesSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    setActiveRolesGroup(state, { payload }: PayloadAction<string>) {
      state.activeRolesGroup = payload
    },
  },

  extraReducers: builder => {
    builder.addCase(newRolesGroup.fulfilled, (state, { payload }) => {
      state.rolesGroup = payload.data
    })
    builder.addCase(deleteRolesGroup.fulfilled, (state, { payload }) => {
      state.rolesGroup = payload.data
    })
    builder.addCase(changeRolesGroup.fulfilled, (state, { payload }) => {
      state.rolesGroup = payload.data
    })
    builder.addCase(changeNameRolesGroup.fulfilled, (state, { payload }) => {
      state.rolesGroup = payload.data
    })
    builder
      .addMatcher(isFulfilled(...rolesListThunks), (state, { payload }) => {
        state.roles = payload.data
        state.error = ''
      })
      .addMatcher(isFulfilled(...roleGroupListThunks), (state, { payload }) => {
        state.rolesGroup = payload.data
        state.error = ''
      })
      .addMatcher(isFulfilled(...rolesThunks), state => {
        state.isLoadingRoles = false
        state.error = ''
      })
      .addMatcher(isPending(...rolesThunks), state => {
        state.isLoadingRoles = true
      })
      .addMatcher(isRejected(...rolesThunks), (state, { payload }) => {
        state.isLoadingRoles = false
        state.error = payload ?? ''
      })
  },
})

export const rolesReducer = rolesSlice.reducer
export const { setActiveRolesGroup } = rolesSlice.actions
