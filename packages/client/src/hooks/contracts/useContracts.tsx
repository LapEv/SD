import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { ContractsActions } from './contractsActions'
import {
  changeContract,
  deleteContract,
  getContracts,
  getContractsByClientID,
  newContract,
  newContractName,
} from 'api/index.api'
import { ContractsState } from 'store/slices/contracts/interfaces'
import { resetContracts, setActiveContract } from 'store/slices/contracts'
import { useMemo } from 'react'

export function useContracts(): [ContractsState, ContractsActions] {
  const contracts = useSelector((state: RootState) => state.contracts)
  const dispatch = useAppDispatch()

  const actions = useMemo<ContractsActions>(
    () => ({
      getContracts() {
        dispatch(getContracts())
      },
      getContractsByClientID(id_client) {
        dispatch(getContractsByClientID(id_client))
      },
      newContract(data) {
        dispatch(newContract(data))
      },
      newContractName({ contract, id, id_client }) {
        dispatch(newContractName({ contract, id, id_client }))
      },
      deleteContract(data) {
        dispatch(deleteContract(data))
      },
      changeContract(data) {
        dispatch(changeContract(data))
      },
      setActiveContract(id) {
        dispatch(setActiveContract(id))
      },
      resetContracts() {
        dispatch(resetContracts())
      },
    }),
    [dispatch],
  )
  return [contracts, actions]
}
