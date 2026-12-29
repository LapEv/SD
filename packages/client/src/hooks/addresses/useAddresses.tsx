import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { AddressesActions } from './AddressesActions'
import { AddressesState } from 'store/slices/addresses/interfaces'
import {
  getAddresses,
  getRegions,
  newAddress,
  newAddressForObject,
  newRegion,
  deleteAddress,
  deleteRegion,
  changeAddress,
  changeRegion,
} from 'api/index.api'
import { clearNewIDAddress } from 'store/slices/addresses'
import { useMemo } from 'react'

export function useAddresses(): [AddressesState, AddressesActions] {
  const addresses = useSelector((state: RootState) => state.addresses)
  const dispatch = useAppDispatch()

  const actions = useMemo<AddressesActions>(
    () => ({
      getAddresses() {
        dispatch(getAddresses())
      },
      getRegions() {
        dispatch(getRegions())
      },
      newAddress(data) {
        dispatch(newAddress(data))
      },
      newAddressForObject(data) {
        dispatch(newAddressForObject(data))
      },
      newRegion(data) {
        dispatch(newRegion(data))
      },
      deleteAddress(data) {
        dispatch(deleteAddress(data))
      },
      deleteRegion(data) {
        dispatch(deleteRegion(data))
      },
      changeAddress(newAddress, id) {
        dispatch(changeAddress({ newAddress, id }))
      },
      changeRegion(newRegion, id) {
        dispatch(changeRegion({ newRegion, id }))
      },
      clearNewIDAddress() {
        dispatch(clearNewIDAddress())
      },
    }),
    [dispatch],
  )
  return [addresses, actions]
}
