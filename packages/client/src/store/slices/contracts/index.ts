import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { ContractsState } from './interfaces'
import {
  changeContract,
  deleteContract,
  getContracts,
  getContractsByClientID,
  newContract,
  newContractName,
} from 'api/index.api'

const initialState: ContractsState = {
  contracts: [],
  activeContract: '',
  isLoadingContracts: false,
  error: '',
}

const contractsThunks = [
  changeContract,
  deleteContract,
  getContracts,
  getContractsByClientID,
  newContract,
  newContractName,
] as const

export const contractsSlice = createSlice({
  name: 'contracts',
  initialState,
  reducers: {
    setActiveContract(state, { payload }: PayloadAction<string>) {
      state.activeContract = payload
    },
    resetContracts(state) {
      state.contracts = []
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isFulfilled(...contractsThunks), (state, { payload }) => {
        state.contracts = payload.data
        state.isLoadingContracts = false
        state.error = ''
      })
      .addMatcher(isPending(...contractsThunks), state => {
        state.isLoadingContracts = true
      })
      .addMatcher(isRejected(...contractsThunks), (state, { payload }) => {
        state.isLoadingContracts = false
        state.error = payload ?? ''
      })
  },
})

export const contractsReducer = contractsSlice.reducer
export const { setActiveContract, resetContracts } = contractsSlice.actions
