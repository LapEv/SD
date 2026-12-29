import { useSelector } from 'react-redux'
import { selectFilteredINCs } from 'store/selectors/filteredINC'
import { INC } from 'store/slices/incidents/interfaces'

export const useFilterINCData = (): INC[] => useSelector(selectFilteredINCs)
