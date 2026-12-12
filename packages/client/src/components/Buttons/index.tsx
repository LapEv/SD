import MuiButton from '@mui/material/Button'
import { TButtonProps } from './interfaces'
import { memo } from 'react'

export const Button = memo((props: TButtonProps) => {
  const { sx, ...otherprops } = props

  return (
    <MuiButton
      className="baseButton"
      variant="contained"
      sx={sx}
      {...otherprops}
    />
  )
})
