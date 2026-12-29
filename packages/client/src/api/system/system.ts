import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { ChangePasswordProps, ISystem } from 'store/slices/system/interfaces'
import { handleApiError, handleApiSuccess, SuccessPayload } from 'api/handleApi'
import { WithMessage } from 'api/interfaces'

export const getSystem = createAsyncThunk<
  ISystem,
  void,
  { rejectValue: string }
>('system/getSystem', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<ISystem[]>(
      ApiEndPoints.System.getSystem,
    )
    return data[0] ?? null
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить параметры системы: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const setSystem = createAsyncThunk<
  WithMessage<ISystem>,
  ISystem,
  { rejectValue: string }
>('system/setSystem', async (system: ISystem, thunkAPI) => {
  try {
    const { data } = await authhost.post<ISystem>(
      ApiEndPoints.System.setSystem,
      system,
    )
    return {
      data,
      ...handleApiSuccess('Параметры системы изменены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось сохранить параметры системы: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changePasswordSystem = createAsyncThunk<
  SuccessPayload,
  ChangePasswordProps,
  { rejectValue: string }
>(
  'system/changePasswordSystem',
  async (value: ChangePasswordProps, thunkAPI) => {
    try {
      await authhost.post(ApiEndPoints.System.changePasswordSystem, value)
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
  },
)

export const generatePassword = createAsyncThunk<
  WithMessage<string>,
  number,
  { rejectValue: string }
>('system/generatePassword', async (length: number, thunkAPI) => {
  try {
    const { data } = await authhost.post<string>(
      ApiEndPoints.System.generatePassword,
      { length },
    )
    return {
      data,
      ...handleApiSuccess('Пароль успешно сгенерирован'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось сгенерировать пароль: ',
      thunkAPI.rejectWithValue,
    )
  }
})
