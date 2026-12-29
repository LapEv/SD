import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { TableINCState } from 'store/slices/tableINC/interfaces'
import { TableINCActions } from './tableINCActions'
import {
  setSettings,
  setSettingsFromTemplate,
  setOrder,
  setOrderBy,
  setPage,
  setRowsPerPage,
  setDense,
  setColumnBorder,
  setCellBorder,
  setTimeInterval,
  setNotificationsINC,
  setSelected,
  setColumnOptions,
  setColumnX,
  setActiveDragCell,
  setFilterListOptions,
  setSearchValue,
  setModal,
  setToCloud,
} from 'store/slices/tableINC'
import { useMemo } from 'react'

export function useTableINC(): [TableINCState, TableINCActions] {
  const tableINC = useSelector((state: RootState) => state.tableINC)
  const dispatch = useAppDispatch()

  const actions = useMemo<TableINCActions>(
    () => ({
      setSettings(data) {
        dispatch(setSettings(data))
      },
      setSettingsFromTemplate(data) {
        dispatch(setSettingsFromTemplate(data))
      },
      setOrder(data) {
        dispatch(setOrder(data))
      },
      setOrderBy(data) {
        dispatch(setOrderBy(data))
      },
      setPage(data) {
        dispatch(setPage(data))
      },
      setRowsPerPage(data) {
        dispatch(setRowsPerPage(data))
      },
      setDense(data) {
        dispatch(setDense(data))
      },
      setColumnBorder(data) {
        dispatch(setColumnBorder(data))
      },
      setCellBorder(data) {
        dispatch(setCellBorder(data))
      },
      setTimeInterval(data) {
        dispatch(setTimeInterval(data))
      },
      setNotificationsINC(data) {
        dispatch(setNotificationsINC(data))
      },
      setSelected(data) {
        dispatch(setSelected(data))
      },
      setColumnOptions(data) {
        dispatch(setColumnOptions(data))
      },
      setColumnX(data) {
        dispatch(setColumnX(data))
      },
      setActiveDragCell(data) {
        dispatch(setActiveDragCell(data))
      },
      setFilterListOptions(data) {
        dispatch(setFilterListOptions(data))
      },
      setSearchValue(data) {
        dispatch(setSearchValue(data))
      },
      setModal(data) {
        dispatch(setModal(data))
      },
      setToCloud(data) {
        dispatch(setToCloud(data))
      },
    }),
    [dispatch],
  )
  return [tableINC, actions]
}
