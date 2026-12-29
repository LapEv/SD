import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit'
import { SystemState } from './interfaces'
import { generatePassword, getSystem, setSystem } from 'api/index.api'

const initialState: SystemState = {
  system: {
    general: {
      name: '',
      emailSystem: '',
    },
    auth: {
      passwordMinLength: 5,
      passwordMaxLength: 30,
    },
    additional: {
      maxSizeFileUpload: 50,
    },
    emailServer: {
      timeZoneForNotification: 3,
      host: '',
      port: 0,
      email: '',
      password: '',
    },
    incident: {
      daysForClose: 0,
      emailTechnicalSupport: '',
      maxSavedTemplates: 5,
    },
  },
  isLoadingSystem: false,
  generatedPassword: '',
  error: '',
}

const systemThunks = [generatePassword, getSystem, setSystem] as const

export const systemSlice = createSlice({
  name: 'system',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(setSystem.fulfilled, (state, { payload }) => {
      state.system = payload.data
    })
    builder.addCase(getSystem.fulfilled, (state, { payload }) => {
      if (payload) {
        state.system = payload
      }
    })
    builder.addCase(generatePassword.fulfilled, (state, { payload }) => {
      state.generatedPassword = payload.data
    })
    builder
      .addMatcher(isFulfilled(...systemThunks), state => {
        state.isLoadingSystem = false
        state.error = ''
      })
      .addMatcher(isPending(...systemThunks), state => {
        state.isLoadingSystem = true
      })
      .addMatcher(isRejected(...systemThunks), (state, { payload }) => {
        state.isLoadingSystem = false
        state.error = payload ?? ''
      })
  },
})

export const systemReducer = systemSlice.reducer
