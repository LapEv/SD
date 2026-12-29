import { useSelector } from 'react-redux'
import {
  getUserInfo,
  getActiveUsers,
  getFieldEngineers,
  updateProfile,
  changeAvatar,
  changePassword,
  changeUserAppOptions,
  checkUser,
  getUserStatus,
  deleteUser,
  updateUser,
  getDispatchers,
  newUser,
  deleteAvatar,
  resetPassword,
  signin,
} from 'api/index.api'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import {
  setActiveUserInfo,
  signout,
  updateUserData,
  setAvatar,
  changeColorTheme,
  clearAvatar,
  clearUserInfo,
} from 'store/slices/auth'
import { AuthActions } from './authActions'
import { useMemo } from 'react'
import { AuthState } from 'store/slices/auth/interfaces'

export function useAuth(): [AuthState, AuthActions] {
  const auth = useSelector((state: RootState) => state.auth)
  const dispatch = useAppDispatch()

  const actions = useMemo<AuthActions>(
    () => ({
      signin(authData) {
        dispatch(signin(authData))
      },
      newUser(newUserData) {
        dispatch(newUser(newUserData))
      },
      signout() {
        dispatch(signout())
      },
      updateProfile(data) {
        dispatch(updateProfile(data))
      },
      changeAvatar(data) {
        dispatch(changeAvatar(data))
      },
      changePassword(data) {
        dispatch(changePassword(data))
      },
      resetPassword(data) {
        dispatch(resetPassword(data))
      },
      changeUserAppOptions(options) {
        dispatch(changeUserAppOptions(options))
      },
      getUserInfo(id) {
        dispatch(getUserInfo(id))
      },
      getFieldEngineers() {
        dispatch(getFieldEngineers())
      },
      getDispatchers() {
        dispatch(getDispatchers())
      },
      getActiveUsers(data) {
        dispatch(getActiveUsers(data))
      },
      checkUser() {
        dispatch(checkUser())
      },
      updateUserData(data) {
        dispatch(updateUserData(data))
      },
      // updateEditStatus(data) {
      //   dispatch(updateEditStatus(data))
      // },
      getUserStatus() {
        dispatch(getUserStatus())
      },
      deleteUser(id, reasonOfDelete) {
        dispatch(deleteUser({ id, reasonOfDelete }))
      },
      updateUser(data) {
        dispatch(updateUser(data))
      },
      setActiveUserInfo(data) {
        dispatch(setActiveUserInfo(data))
      },
      deleteAvatar(id) {
        dispatch(deleteAvatar(id))
      },
      setAvatar(data) {
        dispatch(setAvatar(data))
      },
      changeColorTheme(data) {
        dispatch(changeColorTheme(data))
      },
      clearAvatar() {
        dispatch(clearAvatar())
      },
      clearUserInfo() {
        dispatch(clearUserInfo())
      },
    }),
    [dispatch],
  )
  return [auth, actions]
}
