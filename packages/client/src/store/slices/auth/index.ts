import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import {
  getUserInfo,
  updateProfile,
  changeAvatar,
  checkUser,
  getActiveUsers,
  getUserStatus,
  updateUser,
  getFieldEngineers,
  getDispatchers,
  deleteUser,
  deleteAvatar,
  changeUserAppOptions,
  signin,
  getAvatar,
  getAvatarListUser,
} from 'api/index.api'
import { AuthState, IColorTheme, User } from './interfaces'
import { ThemeColor } from 'themes/themeConfig'

const initialState: AuthState = {
  user: {},
  userInfo: {},
  activeUserInfo: '',
  userData: {},
  users: [],
  userStatus: [],
  fieldEngineers: [],
  dispatchers: [],
  avatar: '',
  avatarListUser: '',
  userByDepartment: [],
  colorTheme: ThemeColor,
  admin: false,
  superAdmin: false,
  isLoadingAuth: true,
  error: '',
}

const authThunks = [
  getUserInfo,
  updateProfile,
  changeAvatar,
  checkUser,
  getActiveUsers,
  getUserStatus,
  updateUser,
  getFieldEngineers,
  getDispatchers,
  deleteUser,
  deleteAvatar,
  changeUserAppOptions,
  signin,
  getAvatar,
  getAvatarListUser,
] as const

const applyUser = (state: AuthState, user: User) => {
  state.user = user
  state.userData = user
  state.admin =
    user.RolesGroup?.group.includes('ADMIN') ||
    user.RolesGroup?.group.includes('SUPERADMIN') ||
    false
  state.superAdmin = user.RolesGroup?.group.includes('SUPERADMIN') ?? false
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateUserData(state, { payload }: PayloadAction<User>) {
      state.userData = payload
    },
    clearUser(state) {
      state.user = {}
    },
    signout(state) {
      state.error = ''
      state.user = {}
      state.userData = {}
      state.userInfo = {}
      state.avatarListUser = ''
      state.avatar = ''
    },
    setActiveUserInfo(state, { payload }: PayloadAction<string>) {
      state.activeUserInfo = payload
    },
    setAvatar(state, { payload }: PayloadAction<string>) {
      state.avatar = payload
    },
    changeColorTheme(state, { payload }: PayloadAction<IColorTheme>) {
      state.colorTheme = payload
    },
    clearAvatar(state) {
      state.avatarListUser = ''
    },
    clearUserInfo(state) {
      state.userInfo = {}
    },
  },
  extraReducers: builder => {
    builder.addCase(signin.fulfilled, (state, { payload }) =>
      applyUser(state, payload.data.user),
    )
    builder.addCase(checkUser.fulfilled, (state, { payload }) => {
      if (payload.data.user) applyUser(state, payload.data.user)
      else localStorage.setItem('theme', 'light')
    })
    builder.addCase(getUserInfo.fulfilled, (state, { payload }) => {
      state.userInfo = payload
    })
    builder.addCase(getFieldEngineers.fulfilled, (state, { payload }) => {
      state.fieldEngineers = payload
    })
    builder.addCase(getDispatchers.fulfilled, (state, { payload }) => {
      state.dispatchers = payload
    })
    builder.addCase(getActiveUsers.fulfilled, (state, { payload }) => {
      state.users = payload
    })
    builder.addCase(updateProfile.fulfilled, (state, { payload }) => {
      state.user = payload.data
    })
    builder.addCase(changeAvatar.fulfilled, (state, { payload }) => {
      state.user = payload.data
    })
    builder.addCase(deleteAvatar.fulfilled, (state, { payload }) => {
      state.user = payload.data
      state.avatar = ''
    })
    builder.addCase(changeUserAppOptions.fulfilled, (state, { payload }) => {
      state.user = payload.data
    })
    builder.addCase(getUserStatus.fulfilled, (state, { payload }) => {
      state.userStatus = payload
    })
    builder.addCase(updateUser.fulfilled, (state, { payload }) => {
      state.userInfo = payload.data
    })
    builder.addCase(deleteUser.fulfilled, state => {
      state.userInfo = {}
      state.userData = {}
    })
    builder.addCase(getAvatar.fulfilled, (state, { payload }) => {
      state.avatar = payload
    })
    builder.addCase(getAvatarListUser.fulfilled, (state, { payload }) => {
      state.avatarListUser = payload
    })
    builder
      .addMatcher(isFulfilled(...authThunks), state => {
        state.isLoadingAuth = false
        state.error = ''
      })
      .addMatcher(isPending(...authThunks), state => {
        state.isLoadingAuth = true
      })
      .addMatcher(isRejected(...authThunks), (state, { payload }) => {
        state.isLoadingAuth = false
        state.error = payload ?? ''
      })
  },
})

export const authReducer = authSlice.reducer
export const {
  updateUserData,
  clearUser,
  signout,
  setActiveUserInfo,
  setAvatar,
  changeColorTheme,
  clearAvatar,
  clearUserInfo,
} = authSlice.actions
