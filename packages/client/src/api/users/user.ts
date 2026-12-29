import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  Login,
  User,
  ChangePasswordProps,
  AvatarProps,
  UserStatus,
  delData,
  ICheckUser,
  NewUser,
  ChangeAppProps,
  ResetPasswordProps,
} from 'store/slices/auth/interfaces'
import { authhost, host, ApiEndPoints, authFileHost } from 'api/config'
import { WithMessage, WithoutMessage } from 'api/interfaces'
import { handleApiError, handleApiSuccess, SuccessPayload } from 'api/handleApi'
import { Division } from 'store/slices/structure/interfaces'

export const signin = createAsyncThunk<
  WithMessage<ICheckUser>,
  Login,
  { rejectValue: string }
>('user/signin', async (loginData: Login, thunkAPI) => {
  try {
    const { data } = await host.post<ICheckUser>(
      ApiEndPoints.User.SignIn,
      loginData,
    )
    localStorage.setItem('token', data.token as string)
    localStorage.setItem('theme', data.user.theme ?? 'light')
    return {
      data,
      ...handleApiSuccess('Успешный вход в систему'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось авторизоваться: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newUser = createAsyncThunk<
  WithMessage<Division[]>,
  NewUser,
  { rejectValue: string }
>('structure/newUser', async (newUserData: NewUser, thunkAPI) => {
  try {
    const { data } = await authhost.post<Division[]>(
      ApiEndPoints.User.newUser,
      newUserData,
    )
    return {
      data,
      ...handleApiSuccess('Пользователь зарегистрирован успешно'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось зарегистрироваться: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getUserInfo = createAsyncThunk<
  User,
  string,
  { rejectValue: string }
>('user/getUserInfo', async (id: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<User>(ApiEndPoints.User.UserInfo, {
      id,
    })
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getActiveUsers = createAsyncThunk<
  User[],
  User,
  { rejectValue: string }
>('user/getActiveUsers', async (dataFind: User, thunkAPI) => {
  try {
    const { data } = await authhost.post<User[]>(
      ApiEndPoints.User.GetUsers,
      dataFind,
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные пользователей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getDispatchers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>('user/getDispatchers', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.post<User[]>(
      ApiEndPoints.User.getDispatchers,
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные пользователей по диспетчерам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getFieldEngineers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>('user/getFieldEngineers', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.post<User[]>(
      ApiEndPoints.User.getFieldEngineers,
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные пользователей по инженерам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const checkUser = createAsyncThunk<
  WithoutMessage<ICheckUser>,
  void,
  { rejectValue: string }
>('user/checkUser', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<ICheckUser>(ApiEndPoints.User.checkUser)
    localStorage.setItem('theme', data.user.theme ?? 'light')
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const updateProfile = createAsyncThunk<
  WithMessage<User>,
  User,
  { rejectValue: string }
>('user/updateProfile', async (newProfile: User, thunkAPI) => {
  try {
    const { data } = await authhost.put<User>(
      ApiEndPoints.User.UpdateProfile,
      newProfile,
    )
    return {
      data,
      ...handleApiSuccess('Данные пользователя успешно изменены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось обновить данные пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeAvatar = createAsyncThunk<
  WithMessage<User>,
  AvatarProps,
  { rejectValue: string }
>(
  'user/changeAvatar',
  async ({ id_avatarFiles, selectedFile, id }: AvatarProps, thunkAPI) => {
    try {
      const formData = new FormData()
      formData.append('file', selectedFile.info as File)
      formData.append('id', id)
      formData.append('fileName', selectedFile?.info?.name as string)
      formData.append('id_avatarFiles', id_avatarFiles)
      const { data } = await authFileHost.post(
        ApiEndPoints.Files.uploadAvatars,
        formData,
      )
      return {
        data,
        ...handleApiSuccess('Новая аватарка успешно сохранена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось обновить аватар пользовател: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changePassword = createAsyncThunk<
  SuccessPayload,
  ChangePasswordProps,
  { rejectValue: string }
>('user/changePassword', async (value: ChangePasswordProps, thunkAPI) => {
  try {
    await authhost.post(ApiEndPoints.User.ChangePassword, value)
    return {
      ...handleApiSuccess('Пароль успешно изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить пароль: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const resetPassword = createAsyncThunk<
  SuccessPayload,
  ResetPasswordProps,
  { rejectValue: string }
>('user/resetPassword', async (value: ResetPasswordProps, thunkAPI) => {
  try {
    await authhost.post(ApiEndPoints.User.ResetPassword, value)
    return {
      ...handleApiSuccess('Пароль успешно сброшен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось сбросить пароль: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeUserAppOptions = createAsyncThunk<
  WithoutMessage<User>,
  ChangeAppProps,
  { rejectValue: string }
>('user/changeUserAppOptions', async (appOptions: ChangeAppProps, thunkAPI) => {
  try {
    const { data } = await authhost.post<User>(
      ApiEndPoints.User.ChangeUserAppOptions,
      appOptions,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось обновить настройки приложения: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getUserStatus = createAsyncThunk<
  UserStatus[],
  void,
  { rejectValue: string }
>('user/getUserStatus', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<UserStatus[]>(
      ApiEndPoints.User.GetUserStatus,
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить статусы пользователей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteUser = createAsyncThunk<
  WithMessage<Division[]>,
  delData,
  { rejectValue: string }
>('user/deleteUser', async (arg: delData, thunkAPI) => {
  try {
    const { data } = await authhost.post<Division[]>(
      ApiEndPoints.User.DeleteUser,
      arg,
    )
    return { data, ...handleApiSuccess('Пользователь перемещен в архив') }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось переместить пользователя в архив: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const updateUser = createAsyncThunk<
  WithMessage<User>,
  User,
  { rejectValue: string }
>('user/updateUser', async (userData: User, thunkAPI) => {
  try {
    const id = userData.id
    const { data } = await authhost.post<User>(ApiEndPoints.User.UpdateUser, {
      id,
      userData,
    })
    return {
      data,
      ...handleApiSuccess('Данные пользователя обновлены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось обновить данные пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteAvatar = createAsyncThunk<
  WithMessage<User>,
  string,
  { rejectValue: string }
>('user/deleteAvatar', async (id: string, thunkAPI) => {
  try {
    const { data } = await authFileHost.post<User>(
      ApiEndPoints.Files.deleteAvatar,
      { id },
    )
    return {
      data,
      ...handleApiSuccess('Аватарка удалена'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить аватар пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})
