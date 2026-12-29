import { IconButton, Tooltip } from '@mui/material'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import { useState } from 'react'
import { ExportExcel } from './ExportExcel'

export const ExportExcelButton = () => {
  const [exportExcel, setExportExcel] = useState<boolean>(false)

  return (
    <>
      <Tooltip
        title="Export XLS"
        enterDelay={300}
        leaveDelay={100}
        placement="top">
        <IconButton
          id="exportExcel-menu-trigger"
          aria-haspopup="true"
          className={'exportExcelIconButton'}
          onClick={() => setExportExcel(true)}>
          <FileDownloadOutlinedIcon className={'exportExcelIcon'} />
        </IconButton>
      </Tooltip>
      {exportExcel && <ExportExcel setExportExcel={setExportExcel} />}
    </>
  )
}
