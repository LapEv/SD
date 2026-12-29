import { MuiDiv } from 'components/MUI'
import { Normal } from './Normal'
import { Compressed } from './Compressed'
import { XCompressed } from './XCompressed'
import { memo, useEffect, useRef } from 'react'
import * as usePrint from 'react-to-print'
import { useFilterINCData, useMessage } from 'hooks/index.hooks'
import { IPrintType } from '../../interfaces'

export const PrintType = memo(({ printType, setPrintType }: IPrintType) => {
  const contentToPrint = useRef<HTMLDivElement>(null)
  const [, { setMessage }] = useMessage()

  const handlePrint = usePrint.useReactToPrint({
    contentRef: contentToPrint,
    documentTitle: 'Печать',
  })

  const filteredINCs = useFilterINCData()

  useEffect(() => {
    if (!printType) return

    if (!filteredINCs.length) {
      setMessage({ text: 'Нет инцидентов для печати!', type: 'error' })
      setPrintType('')
      return
    }

    const timer = setTimeout(() => {
      handlePrint()
      setPrintType('')
    }, 50)

    return () => clearTimeout(timer)
  }, [printType])

  if (!printType) return null
  return (
    <MuiDiv className={'containerToPrint'}>
      <MuiDiv ref={contentToPrint} className={'printType'}>
        {printType === 'normal' && <Normal />}
        {printType === 'compressed' && <Compressed />}
        {printType === 'xcompressed' && <XCompressed />}
      </MuiDiv>
    </MuiDiv>
  )
})
