import { useSelector } from 'react-redux'
import { SystemActions } from './systemActions'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { SystemState } from 'store/slices/system/interfaces'
import {
  changePasswordSystem,
  generatePassword,
  getSystem,
  setSystem,
} from 'api/index.api'

export function useSystem(): [SystemState, SystemActions] {
  const system = useSelector((state: RootState) => state.system)
  const dispatch = useAppDispatch()

  return [
    system,
    {
      setSystem(data) {
        dispatch(setSystem(data))
      },
      getSystem() {
        dispatch(getSystem())
      },
      changePasswordSystem(data) {
        dispatch(changePasswordSystem(data))
      },
      generatePassword(length) {
        dispatch(generatePassword(length))
      },
    },
  ]
}
