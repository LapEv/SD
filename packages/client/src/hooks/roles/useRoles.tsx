import { useSelector } from 'react-redux'
import {
  getRoles,
  getRolesGroup,
  getRolesGroupNotRoles,
  getRolesGroupByID,
  newRole,
  newRolesGroup,
  deleteRoles,
  deleteRolesGroup,
  changeRolesGroup,
  changeNameRolesGroup,
  changeNameRole,
} from 'api/index.api'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { RolesActions } from './rolesActions'
import { RolesState } from 'store/slices/roles/interfaces'
import { setActiveRolesGroup } from 'store/slices/roles'
import { useMemo } from 'react'

export function useRoles(): [RolesState, RolesActions] {
  const roles = useSelector((state: RootState) => state.roles)
  const dispatch = useAppDispatch()

  const actions = useMemo<RolesActions>(
    () => ({
      getRoles() {
        dispatch(getRoles())
      },
      getRolesGroup() {
        dispatch(getRolesGroup())
      },
      getRolesGroupByID(id) {
        dispatch(getRolesGroupByID(id))
      },
      getRolesGroupNotRoles() {
        dispatch(getRolesGroupNotRoles())
      },
      setActiveRolesGroup(data) {
        dispatch(setActiveRolesGroup(data))
      },
      newRole(data) {
        dispatch(newRole(data))
      },
      newRolesGroup(data) {
        dispatch(newRolesGroup(data))
      },
      deleteRoles(data) {
        dispatch(deleteRoles(data))
      },
      deleteRolesGroup(data) {
        dispatch(deleteRolesGroup(data))
      },
      changeRolesGroup(selectedRoles, activeRolesGroup) {
        dispatch(changeRolesGroup({ selectedRoles, activeRolesGroup }))
      },
      changeNameRolesGroup(data) {
        dispatch(changeNameRolesGroup(data))
      },
      changeNameRole(data) {
        dispatch(changeNameRole(data))
      },
    }),
    [dispatch],
  )
  return [roles, actions]
}
