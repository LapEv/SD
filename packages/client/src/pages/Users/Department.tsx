import { memo, useEffect, useState } from 'react'
import { ListItemText, ListItemButton } from '@mui/material'
import Collapse from '@mui/material/Collapse'
import { ListUsers } from './ListUsers'
import { RotateButton, MuiDiv } from 'components/index.components'
import { useStructure } from 'hooks/index.hooks'
import { Department } from 'store/slices/structure/interfaces'

export const DepartmentData = memo(
  ({ departmentName, id_department, Users }: Department) => {
    const [{ activeDepartment }, { setActiveDepartment }] = useStructure()
    const [open, setOpen] = useState(false)

    const handleClick = () => {
      if (!open) {
        setActiveDepartment(id_department as string)
      }
      setOpen(!open)
    }

    useEffect(() => {
      if (activeDepartment !== id_department) {
        setOpen(false)
      }
    }, [activeDepartment])

    return (
      <MuiDiv className={'flexColumn'}>
        <ListItemButton
          divider={open}
          className={'itemButtonCollapse'}
          onClick={handleClick}>
          <ListItemText primary={departmentName} className="textDepartment" />
          <RotateButton open={open} />
        </ListItemButton>
        <Collapse
          className={'collapseList'}
          in={open}
          timeout="auto"
          unmountOnExit>
          {Users?.map(
            value =>
              value.status !== 'SUPERADMIN' && (
                <ListUsers {...value} key={value.id} />
              ),
          )}
        </Collapse>
      </MuiDiv>
    )
  },
)
