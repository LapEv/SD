import { useSelector } from 'react-redux'
import { useAppDispatch } from 'store/hooks'
import { StructureActions } from './structureActions'
import {
  deleteDepartment,
  deleteDivision,
  getDepartments,
  getDivisions,
  newDepartment,
  newDivision,
  changeNameDivision,
  changeNameDepartment,
} from 'api/index.api'
import { setActiveDepartment, setActiveDivision } from 'store/slices/structure'
import { RootState } from 'store/index.store'
import { StructureState } from 'store/slices/structure/interfaces'
import { useMemo } from 'react'

export function useStructure(): [StructureState, StructureActions] {
  const structure = useSelector((state: RootState) => state.structure)
  const dispatch = useAppDispatch()

  const actions = useMemo<StructureActions>(
    () => ({
      getDivisions() {
        dispatch(getDivisions())
      },
      getDepartments() {
        dispatch(getDepartments())
      },
      newDivision(data) {
        dispatch(newDivision(data))
      },
      newDepartment(data) {
        dispatch(newDepartment(data))
      },
      deleteDivision(divisions) {
        dispatch(deleteDivision(divisions))
      },
      deleteDepartment(department) {
        dispatch(deleteDepartment(department))
      },
      setActiveDivision(division) {
        dispatch(setActiveDivision(division))
      },
      setActiveDepartment(department) {
        dispatch(setActiveDepartment(department))
      },
      changeNameDivision(data) {
        dispatch(changeNameDivision(data))
      },
      changeNameDepartment(data) {
        dispatch(changeNameDepartment(data))
      },
    }),
    [dispatch],
  )
  return [structure, actions]
}
