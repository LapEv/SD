import { LinearProgressWithLabel, MuiDiv } from 'components/index.components'
import { IIndicatorCell } from '../../interfaces'
import { GetIndicatorData } from 'pages/ControlRoom/Incidents'

export const Indicator = ({
  timeSLA,
  timeReg,
  timeCloseCheck,
  inc,
  status,
  classContainer,
  theme,
}: IIndicatorCell) => {
  const { percent, indicator, value } = GetIndicatorData({
    timeSLA,
    timeReg,
    timeCloseCheck,
    inc,
    status,
    theme,
  })

  return (
    <MuiDiv className={`boxIndicatorContainer ${classContainer}`}>
      <LinearProgressWithLabel
        variant="determinate"
        sx={{ backgroundColor: indicator ?? '#000000' }}
        indicator={indicator}
        percent={percent}
        value={value}
      />
    </MuiDiv>
  )
}
