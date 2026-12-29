import { useFilterINCData } from 'hooks/index.hooks'
import * as XLSX from 'xlsx'
import { prepareDataINCs } from './prepareDataINCs'
import { useEffect } from 'react'
import { IExportExcel } from '../../interfaces'

export const ExportExcel = ({ setExportExcel }: IExportExcel) => {
  const filteredINCs = useFilterINCData()

  useEffect(() => {
    const dataINCs = prepareDataINCs(filteredINCs)
    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.aoa_to_sheet(dataINCs)
    XLSX.utils.book_append_sheet(workbook, worksheet, 'INCs')
    XLSX.writeFile(workbook, 'incidents.xlsx')
    setExportExcel(false)
  }, [])

  return <></>
}
