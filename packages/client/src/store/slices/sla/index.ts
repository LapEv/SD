import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { SLAState } from './interfaces'
import {
  getSLA,
  getOLA,
  newSLA,
  newOLA,
  deleteSLA,
  deleteOLA,
  changeSLA,
  changeOLA,
} from 'api/index.api'

const initialState: SLAState = {
  sla: [],
  ola: [],
  activeSLA: '',
  activeSection: '',
  isLoadingSLA: false,
  error: '',
}

const slaThunks = [
  getSLA,
  getOLA,
  newSLA,
  newOLA,
  deleteSLA,
  deleteOLA,
  changeSLA,
  changeOLA,
] as const

const slaListThunks = [getSLA, newSLA, deleteSLA, changeSLA] as const
const olaListThunks = [getOLA, newOLA, deleteOLA, changeOLA] as const

export const slaSlice = createSlice({
  name: 'sla',
  initialState,
  reducers: {
    setActiveSLA(state, { payload }: PayloadAction<string>) {
      state.activeSLA = payload
    },
    setActiveSection(state, { payload }: PayloadAction<string>) {
      state.activeSection = payload
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isFulfilled(...slaListThunks), (state, { payload }) => {
        state.sla = payload.data
      })
      .addMatcher(isFulfilled(...olaListThunks), (state, { payload }) => {
        state.ola = payload.data
      })
      .addMatcher(isFulfilled(...slaThunks), state => {
        state.isLoadingSLA = false
        state.error = ''
      })
      .addMatcher(isPending(...slaThunks), state => {
        state.isLoadingSLA = true
      })
      .addMatcher(isRejected(...slaThunks), (state, { payload }) => {
        state.isLoadingSLA = false
        state.error = payload ?? ''
      })
  },
})

export const slaReducer = slaSlice.reducer
export const { setActiveSLA, setActiveSection } = slaSlice.actions
