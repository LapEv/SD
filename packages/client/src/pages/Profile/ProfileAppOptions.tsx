import { Collapse, ListItemButton, ListItemText } from '@mui/material'
import { RotateButton, SwitchMUI, MuiDiv } from 'components/index.components'
import { memo, useState } from 'react'
import { useAuth, useApp } from 'hooks/index.hooks'
import { ThemeMode } from 'store/slices/auth/interfaces'

export const ProfileAppOptions = memo(() => {
  const [{ user }, { changeUserAppOptions }] = useAuth()
  const [{ device }] = useApp()
  const [open, setOpen] = useState<boolean>(false)
  const [theme, setTheme] = useState<boolean>(
    user.appOptions?.theme === 'light' ? false : true,
  )
  const [font, setFont] = useState<boolean>(
    user.appOptions?.font === 'large' ? false : true,
  )

  const handleClick = () => {
    setOpen(!open)
  }

  const handleChangeTheme = () => {
    setTheme(!theme)
    const appOptions = {
      ...user.appOptions,
      theme: (theme ? 'light' : 'dark') as ThemeMode,
    }
    changeUserAppOptions({ id: user.id as string, appOptions, message: true })
  }

  const handleChangeFont = () => {
    setFont(!font)
    const appOptions = { ...user.appOptions, font: font ? 'large' : 'small' }
    changeUserAppOptions({ id: user.id as string, appOptions, message: true })
  }

  return (
    <MuiDiv className={'profileAppOptionsContainer'}>
      <ListItemButton
        divider={open}
        className={'itemButtonCollapse'}
        onClick={handleClick}>
        <>
          <ListItemText primary={'Настройки приложения'} />
          <RotateButton open={open} handleClick={handleClick} size={'1.5rem'} />
        </>
      </ListItemButton>
      <Collapse
        className={'profileAppOptionsContainer'}
        in={open}
        timeout="auto"
        unmountOnExit>
        <SwitchMUI
          label={`Тема тёмная `}
          onChange={handleChangeTheme}
          checked={theme}
          value={theme}
        />
        {device !== 'mobile' && (
          <SwitchMUI
            label={`Значки маленькие `}
            onChange={handleChangeFont}
            checked={font}
            value={font}
          />
        )}
      </Collapse>
    </MuiDiv>
  )
})
