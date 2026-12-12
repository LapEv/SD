import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/index.hooks'
import { Routes, isEmptyObjField } from 'utils/index.utils'
import { memo } from 'react'
import { LoginPageData } from './LoginPage'
import { MainPage } from 'pages/Main'

export const LoginPage = memo(() => {
  const [{ user, isLoadingAuth }] = useAuth()
  const { state } = useLocation()
  return !isEmptyObjField(user) || (isLoadingAuth && isEmptyObjField(user)) ? (
    isLoadingAuth && isEmptyObjField(user) ? (
      <MainPage />
    ) : (
      <Navigate to={state ? state.from : Routes.Index} replace />
    )
  ) : (
    <LoginPageData />
  )
})
