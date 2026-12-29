import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { AppState } from 'store/slices/app/interfaces'
import { setDataWidth, setDevice, setbtnDisabled } from 'store/slices/app'
import { AppActions } from './appActions'
import { useMemo } from 'react'

export function useApp(): [AppState, AppActions] {
  const app = useSelector((state: RootState) => state.app)
  const dispatch = useAppDispatch()

  const actions = useMemo<AppActions>(
    () => ({
      setDataWidth(dataWidth) {
        dispatch(setDataWidth(dataWidth))
      },
      setDevice(device) {
        dispatch(setDevice(device))
      },
      setbtnDisabled(data) {
        dispatch(setbtnDisabled(data))
      },
    }),
    [dispatch],
  )
  return [app, actions]
}
