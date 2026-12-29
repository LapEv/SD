import { memo, useRef, useState } from 'react'
import {
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
} from '@mui/material'
import PrintIcon from '@mui/icons-material/Print'
import { printTypeData } from '../../data'
import HorizontalRuleOutlinedIcon from '@mui/icons-material/HorizontalRuleOutlined'
import { MuiDiv } from 'components/index.components'
import { PrintType } from './PrintType'

export const Print = memo(() => {
  const [printMenuOpen, setPrintMenuOpen] = useState(false)
  const printMenuTriggerRef = useRef<HTMLButtonElement>(null)
  const [printType, setPrintType] = useState('')

  return (
    <>
      <Tooltip
        title={'Печать'}
        enterDelay={300}
        leaveDelay={100}
        placement="top">
        <IconButton
          ref={printMenuTriggerRef}
          aria-expanded={printMenuTriggerRef ? 'true' : undefined}
          id="print-menu-trigger"
          aria-controls="print-menu"
          aria-haspopup="true"
          className={'printIconButton'}
          onClick={() => setPrintMenuOpen(true)}>
          <PrintIcon className={'printIcon'} />
        </IconButton>
      </Tooltip>
      <Menu
        id="print-menu"
        anchorEl={printMenuTriggerRef.current}
        open={printMenuOpen}
        onClose={() => setPrintMenuOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          list: {
            'aria-labelledby': 'print-menu-trigger',
          },
        }}>
        {printTypeData.map(({ label, value }, index) => (
          <MuiDiv key={`${label}${value}`}>
            <MenuItem
              onClick={() => (setPrintType(value), setPrintMenuOpen(false))}>
              <ListItemIcon>
                <HorizontalRuleOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={label} />
            </MenuItem>
            {index < 2 && <Divider />}
          </MuiDiv>
        ))}
      </Menu>
      {printType && (
        <PrintType printType={printType} setPrintType={setPrintType} />
      )}
    </>
  )
})
