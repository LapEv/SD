import { memo } from 'react'
import { IButtonsFilterINCs } from './interfaces'
import { Button, MuiDiv } from 'components/index.components'

export const ButtonsFilterINCs = memo(
  ({ btnAddHandle, btnClearHandle, btnOkHandle }: IButtonsFilterINCs) => {
    return (
      <MuiDiv className={'buttonsContainerFilter'}>
        <Button onClick={btnAddHandle}>{'Добавить'}</Button>
        <Button onClick={btnClearHandle}>{'Удалить все'}</Button>
        <Button onClick={btnOkHandle}>{'ОК'}</Button>
      </MuiDiv>
    )
  },
)
