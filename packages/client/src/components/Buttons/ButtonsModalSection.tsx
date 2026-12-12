import { memo } from 'react'
import { Handle } from './interfaces'
import { Button, MuiDiv } from 'components/index.components'

export const ButtonsModalSection = memo(
  ({ closeModal, btnName, sx }: Handle) => {
    return (
      <MuiDiv className="buttonsModalSection" sx={sx}>
        <Button type="submit" sx={{ width: '40%', fontWeight: 'bold' }}>
          {btnName ?? 'Изменить'}
        </Button>
        <Button
          sx={{ width: '40%', fontWeight: 'bold' }}
          onClick={() => closeModal(false)}>
          Отмена
        </Button>
      </MuiDiv>
    )
  },
)
