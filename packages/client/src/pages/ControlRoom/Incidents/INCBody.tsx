import { Checkbox, TableBody, TableCell, TableRow } from '@mui/material'
import { useTableINC, useFilterINCData } from 'hooks/index.hooks'
import { useEffect, useMemo } from 'react'
import { getComparator } from 'utils/index.utils'
import { Cells } from './components/Cells'
import { columnData } from './data'

export const INCBody = () => {
  const [
    { order, orderBy, page, rowsPerPage, dense, selected, columnOptions },
    { setSelected, setPage },
  ] = useTableINC()
  const filteredINCs = useFilterINCData()

  const selectClick = (id: string) => {
    const selectedIndex = selected.indexOf(id)
    if (selectedIndex > -1) {
      setSelected(selected.filter(item => item !== id))
    } else {
      setSelected([id, ...selected])
    }
  }

  const maxPage = Math.max(0, Math.ceil(filteredINCs.length / rowsPerPage) - 1)
  const safePage = Math.min(page, maxPage)

  const emptyRows =
    safePage > 0
      ? Math.max(0, (1 + safePage) * rowsPerPage - filteredINCs.length)
      : 0

  const visibleRows = useMemo(
    () =>
      [...filteredINCs]
        .sort(getComparator(order, orderBy))
        .slice(safePage * rowsPerPage, safePage * rowsPerPage + rowsPerPage),
    [order, orderBy, safePage, rowsPerPage, filteredINCs],
  )

  useEffect(() => {
    if (page > maxPage) {
      setPage(maxPage)
    }
  }, [filteredINCs, page, rowsPerPage, setPage])
  const prepareDataColumn = useMemo(
    () =>
      columnData
        .map(value => {
          const newData = columnOptions.find(item => item.id === value.id)
          return newData
            ? {
                ...value,
                width: newData.width,
                disableColumn: newData.disableColumn,
                number: newData.number,
              }
            : value
        })
        .sort((a, b) => (a?.number as number) - (b?.number as number)),
    [columnOptions, columnData],
  )

  return (
    <TableBody>
      {visibleRows.map((row, index) => {
        const isItemSelected = selected.includes(row.id)
        const labelId = `enhanced-table-checkbox-${index}`

        return (
          <TableRow
            hover
            role="checkbox"
            tabIndex={-1}
            key={row.id}
            selected={isItemSelected}>
            <TableCell padding="checkbox" onClick={() => selectClick(row.id)}>
              <Checkbox color="primary" checked={isItemSelected} size="small" />
            </TableCell>
            {prepareDataColumn.map(
              ({ id, type, width, minWidth, disableColumn }) =>
                !disableColumn && (
                  <Cells
                    key={`${id}_${type}`}
                    value={row[id as keyof typeof row] as string}
                    type={type}
                    width={width}
                    labelId={labelId}
                    minWidth={minWidth}
                    id={id}
                    row={row}
                  />
                ),
            )}
          </TableRow>
        )
      })}
      {emptyRows > 0 && (
        <TableRow
          style={{
            height: (dense ? 33 : 53) * emptyRows,
          }}>
          <TableCell colSpan={6} />
        </TableRow>
      )}
    </TableBody>
  )
}
