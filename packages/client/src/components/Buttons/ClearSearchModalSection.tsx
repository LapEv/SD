import { SearchIconElement, ClearButton } from 'components/index.components'
import { IClearSearchModalSection } from './interfaces'

export const ClearSearchModalSection = ({
  length,
  handleClick,
  className,
}: IClearSearchModalSection) => {
  return (
    <>
      {length > 0 ? (
        <ClearButton
          className={className}
          handleClick={handleClick}
          length={length}
        />
      ) : null}
      <SearchIconElement />
    </>
  )
}
