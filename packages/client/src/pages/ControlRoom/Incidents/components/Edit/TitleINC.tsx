import { MuiDiv, ClearButton } from 'components/index.components'
import { Indicator } from '../Indicator/Indicator'
import { ITitleINC, overdueLabel } from '../../interfaces'
import { ITheme } from 'themes/themeConfig'
import { useTheme } from '@emotion/react'

export const TitleINC = ({ newINC, handleModal }: ITitleINC) => {
  const theme = useTheme() as ITheme
  return (
    <MuiDiv className="editTitle">
      {newINC.incident}
      <Indicator
        timeSLA={newINC.timeSLA}
        timeReg={newINC.timeRegistration}
        timeCloseCheck={newINC?.timeCloseCheck}
        status={newINC.status}
        classContainer="boxIndicatorEditINCContainer"
        theme={theme.palette.mode}
      />
      {newINC.overdue ? overdueLabel.true : overdueLabel.false}
      <ClearButton
        handleClick={() => handleModal(false)}
        length={1}
        classNameBox="editINCIconButton"
        className="editINCIcon"
      />
    </MuiDiv>
  )
}
