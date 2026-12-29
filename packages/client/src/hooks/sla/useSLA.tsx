import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { SLAState } from 'store/slices/sla/interfaces'
import { SLAActions } from './slaActions'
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
import { setActiveSection, setActiveSLA } from 'store/slices/sla'
import { useMemo } from 'react'

export function useSLA(): [SLAState, SLAActions] {
  const sla = useSelector((state: RootState) => state.sla)
  const dispatch = useAppDispatch()

  const actions = useMemo<SLAActions>(
    () => ({
      getSLA() {
        dispatch(getSLA())
      },
      getOLA() {
        dispatch(getOLA())
      },
      newSLA(data) {
        dispatch(newSLA(data))
      },
      newOLA(data) {
        dispatch(newOLA(data))
      },
      deleteSLA(data) {
        dispatch(deleteSLA(data))
      },
      deleteOLA(data) {
        dispatch(deleteOLA(data))
      },
      changeSLA(data) {
        dispatch(changeSLA(data))
      },
      changeOLA(data) {
        dispatch(changeOLA(data))
      },
      setActiveSLA(id) {
        dispatch(setActiveSLA(id))
      },
      setActiveSection(id) {
        dispatch(setActiveSection(id))
      },
    }),
    [dispatch],
  )
  return [sla, actions]
}
