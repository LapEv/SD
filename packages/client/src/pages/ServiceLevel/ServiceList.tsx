import { memo, useEffect, useState } from 'react'
import { ListItemText, ListItemButton } from '@mui/material'
import Collapse from '@mui/material/Collapse'
import { RotateButton, MuiDiv } from 'components/index.components'
import { IServiceList, IServiceListDataPage } from 'store/slices/sla/interfaces'
import { useSLA } from 'hooks/index.hooks'
import { SLAList } from '.'

export const ServiceList = memo(({ name, label }: IServiceList) => {
  const [{ sla, ola, activeSection }, { setActiveSection, getSLA, getOLA }] =
    useSLA()
  const [open, setOpen] = useState<boolean>(false)
  const [data, setData] = useState<IServiceListDataPage[]>([])

  const handleClick = () => {
    setOpen(!open)
    setActiveSection(name as string)
  }

  useEffect(() => {
    setData(
      sla.map(
        ({
          sla,
          id,
          days,
          time,
          timeStart,
          timeEnd,
          id_typeOfWork,
          TypesOfWork,
        }) => {
          return {
            sla,
            days,
            id,
            time,
            timeStart,
            timeEnd,
            id_typeOfWork,
            TypesOfWork,
          }
        },
      ),
    )
  }, [sla])

  useEffect(() => {
    setData(
      ola.map(
        ({
          ola,
          id,
          days,
          time,
          timeStart,
          timeEnd,
          id_typeOfWork,
          TypesOfWork,
        }) => {
          return {
            ola,
            id,
            days,
            time,
            timeStart,
            timeEnd,
            id_typeOfWork,
            TypesOfWork,
          }
        },
      ),
    )
  }, [ola])

  useEffect(() => {
    if (activeSection !== name) {
      setOpen(false)
    }
    if (activeSection === 'ola') {
      getOLA()
      return
    }
    getSLA()
  }, [activeSection])

  return (
    <MuiDiv className={'containerCollapse'}>
      <ListItemButton
        divider={open}
        className={'itemButtonCollapse1 height'}
        onClick={handleClick}>
        <ListItemText primary={label} />
        <RotateButton open={open} handleClick={handleClick} size={'2rem'} />
      </ListItemButton>
      <Collapse
        className={'width_100_height_auto'}
        in={open}
        timeout="auto"
        unmountOnExit>
        {data.map(
          ({
            sla,
            ola,
            days,
            time,
            timeStart,
            timeEnd,
            id,
            id_typeOfWork,
            TypesOfWork,
          }) => (
            <SLAList
              sla={sla}
              ola={ola}
              days={days}
              time={time}
              timeStart={timeStart}
              timeEnd={timeEnd}
              id_typeOfWork={id_typeOfWork}
              TypesOfWork={TypesOfWork}
              id={id as string}
              key={`${id}`}
            />
          ),
        )}
      </Collapse>
    </MuiDiv>
  )
})
