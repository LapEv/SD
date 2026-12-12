import { memo, MouseEvent, useEffect, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import CircularProgress from '@mui/material/CircularProgress'
import {
  Message,
  ErrorBoundary,
  FullScreen,
  MuiDiv,
} from 'components/index.components'
import './App.css'
import * as Pages from 'pages/index.pages'
import { MainLayout, ViewFile } from 'layouts/index'
import {
  Routes as Paths,
  isEmptyObjField,
  checkLoading,
} from 'utils/index.utils'
import { RequiredAuth } from 'hoks/RequiredAuth'
import { minHeaderColumnWidth } from 'pages/ControlRoom/Incidents/data'
import { useAuth, useFiles, useTableINC } from 'hooks/index.hooks'

const App = memo(() => {
  const [{ user }, { checkUser }] = useAuth()
  const [{ viewFilePanel }] = useFiles()
  const [{ columnX, columnOptions }, { setColumnX, setColumnOptions }] =
    useTableINC()
  const refApp = useRef<HTMLDivElement>(null)

  const mouseUp = () => {
    if (columnX.position > 0 && columnX.id) {
      const newColumnOptions = columnOptions.map(value =>
        columnX.id === value.id
          ? {
              ...value,
              width: columnX.width,
            }
          : value,
      )
      setColumnOptions(newColumnOptions)
      setColumnX({
        position: 0,
        id: '',
        width: 0,
      })
    }
  }

  const mouseOver = (e: MouseEvent<HTMLElement>) => {
    if (columnX.position > 0 && columnX.id) {
      const diffWidth = e.screenX - columnX.position

      if (columnX.width + diffWidth < minHeaderColumnWidth) {
        const diffMinScreenX = columnX.width - minHeaderColumnWidth
        setColumnX({
          position: columnX.position - diffMinScreenX,
          id: columnX.id,
          width: minHeaderColumnWidth,
        })
        return
      }

      setColumnX({
        position: e.screenX,
        id: columnX.id,
        width: columnX.width + diffWidth,
      })
    }
    e.preventDefault()
  }

  useEffect(() => {
    checkUser()
  }, [])

  return (
    <ErrorBoundary>
      <FullScreen>
        <div
          className="App"
          data-testid="App"
          ref={refApp}
          onMouseUp={mouseUp}
          onMouseMove={mouseOver}>
          {checkLoading() && (
            <MuiDiv className={'appLoading'}>
              <CircularProgress />
            </MuiDiv>
          )}
          <Message />
          {viewFilePanel && <ViewFile />}
          <Routes>
            <Route path={Paths.Index} element={<MainLayout />}>
              <Route
                index
                element={
                  !isEmptyObjField(user) ? <Pages.Home /> : <Pages.Login />
                }
              />
              <Route path={Paths.Login} element={<Pages.Login />} />
              <Route
                path={Paths.Profile}
                element={
                  <RequiredAuth>
                    <Pages.Profile />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.Incidents}
                element={
                  <RequiredAuth>
                    <Pages.Incidents />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.IncidentsConfirm}
                element={
                  <RequiredAuth>
                    <Pages.IncidentsConfirm />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.EngineerRoom}
                element={
                  <RequiredAuth>
                    <Pages.EngineerPage />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.Warehouse}
                element={
                  <RequiredAuth>
                    <Pages.Warehouse />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.System}
                element={
                  <RequiredAuth>
                    <Pages.System />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.Classifier}
                element={
                  <RequiredAuth>
                    <Pages.Classifier />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.Users}
                element={
                  <RequiredAuth>
                    <Pages.Users />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.Clients}
                element={
                  <RequiredAuth>
                    <Pages.Clients />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.ServiceLevel}
                element={
                  <RequiredAuth>
                    <Pages.ServiceLevel />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.AddClientIncident}
                element={
                  <RequiredAuth>
                    <Pages.AddClientIncident />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.CheckIncident}
                element={
                  <RequiredAuth>
                    <Pages.ClientIncidentStatus />
                  </RequiredAuth>
                }
              />
              <Route
                path={Paths.toTechSupport}
                element={
                  <RequiredAuth>
                    <Pages.ClientTechSupport />
                  </RequiredAuth>
                }
              />
            </Route>
            <Route path={Paths.NotFounde} element={<Pages.Error />} />
          </Routes>
        </div>
      </FullScreen>
    </ErrorBoundary>
  )
})

export default App
