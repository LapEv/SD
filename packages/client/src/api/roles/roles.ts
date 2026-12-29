import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { ChangeNameRole, NewRole, Roles } from 'store/slices/roles/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getRoles = createAsyncThunk<
  WithoutMessage<Roles[]>,
  void,
  { rejectValue: string }
>('user/getRoles', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Roles[]>(ApiEndPoints.Roles.getRoles)
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по ролям: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newRole = createAsyncThunk<
  WithMessage<Roles[]>,
  NewRole,
  { rejectValue: string }
>('role/newRole', async (role: NewRole, thunkAPI) => {
  try {
    const { data } = await authhost.post<Roles[]>(
      ApiEndPoints.Roles.newRole,
      role,
    )
    return {
      data,
      ...handleApiSuccess('Новая роль добавлена'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новую роль: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteRoles = createAsyncThunk<
  WithMessage<Roles[]>,
  string[],
  { rejectValue: string }
>('role/deleteRoles', async (selectedRoles: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Roles[]>(
      ApiEndPoints.Roles.deleteRoles,
      {
        selectedRoles,
      },
    )
    return {
      data,
      ...handleApiSuccess('Роли перемещены в архив'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось переместить роли в архив: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeNameRole = createAsyncThunk<
  WithMessage<Roles[]>,
  ChangeNameRole,
  { rejectValue: string }
>('role/changeNameRole', async (nameRole: ChangeNameRole, thunkAPI) => {
  try {
    const { data } = await authhost.post<Roles[]>(
      ApiEndPoints.Roles.changeNameRole,
      nameRole,
    )
    return {
      data,
      ...handleApiSuccess('Название роли изменено'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить название роли: ',
      thunkAPI.rejectWithValue,
    )
  }
})
