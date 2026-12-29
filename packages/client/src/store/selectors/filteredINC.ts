import { createSelector } from '@reduxjs/toolkit'
import { RootState } from 'store/index.store'
import { filterAndSearch } from 'utils/index.utils'

const selectIncidents = (s: RootState) => s.incidents.incidents
const selectFilterListOptions = (s: RootState) => s.tableINC.filterListOptions
const selectSearchValue = (s: RootState) => s.tableINC.searchValue

export const selectFilteredINCs = createSelector(
  [selectIncidents, selectFilterListOptions, selectSearchValue],
  (incidents, filterListOptions, searchValue) =>
    filterAndSearch(incidents, filterListOptions, searchValue),
)
