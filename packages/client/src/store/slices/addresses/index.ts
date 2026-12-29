import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit'
import { AddressesState } from './interfaces'
import {
  getAddresses,
  newAddress,
  deleteAddress,
  changeAddress,
  getRegions,
  newRegion,
  deleteRegion,
  changeRegion,
  newAddressForObject,
} from 'api/index.api'

const initialState: AddressesState = {
  addresses: [],
  regions: [],
  newIDaddress: '',
  isLoadingAddress: false,
  error: '',
}

const addressesThunks = [
  getAddresses,
  newAddress,
  deleteAddress,
  changeAddress,
] as const

const regionsThunks = [
  getRegions,
  newRegion,
  deleteRegion,
  changeRegion,
] as const

const allAddressesThunks = [
  ...addressesThunks,
  ...regionsThunks,
  newAddressForObject,
] as const

export const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    clearNewIDAddress(state) {
      state.newIDaddress = ''
    },
  },
  extraReducers: builder => {
    builder.addCase(newAddressForObject.fulfilled, (state, { payload }) => {
      state.addresses = [...state.addresses, payload.data]
      state.newIDaddress = payload.data.id
    })
    builder
      .addMatcher(isFulfilled(...addressesThunks), (state, { payload }) => {
        state.addresses = payload.data
      })
      .addMatcher(isFulfilled(...regionsThunks), (state, { payload }) => {
        state.regions = payload.data
      })
      .addMatcher(isFulfilled(...allAddressesThunks), state => {
        state.isLoadingAddress = false
        state.error = ''
      })
      .addMatcher(isPending(...allAddressesThunks), state => {
        state.isLoadingAddress = true
      })
      .addMatcher(isRejected(...allAddressesThunks), (state, { payload }) => {
        state.isLoadingAddress = false
        state.error = payload ?? ''
      })
  },
})

export const addressesReducer = addressesSlice.reducer
export const { clearNewIDAddress } = addressesSlice.actions
