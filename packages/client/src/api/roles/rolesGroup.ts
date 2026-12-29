import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ChangeNameRolesGroup,
  NewRolesGroup,
  RolesGroup,
  ChangeRolesGroup,
} from 'store/slices/roles/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getRolesGroup = createAsyncThunk<
  WithoutMessage<RolesGroup[]>,
  void,
  { rejectValue: string }
>('user/getRolesGroup', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<RolesGroup[]>(
      ApiEndPoints.Roles.getRolesGroup,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по группам ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getRolesGroupNotRoles = createAsyncThunk<
  WithoutMessage<RolesGroup[]>,
  void,
  { rejectValue: string }
>('user/getRolesGroupNotRoles', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<RolesGroup[]>(
      ApiEndPoints.Roles.getRolesGroupNotRoles,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по группам ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newRolesGroup = createAsyncThunk<
  WithMessage<RolesGroup[]>,
  NewRolesGroup,
  { rejectValue: string }
>('role/newRolesGroup', async (rolesGroup: NewRolesGroup, thunkAPI) => {
  try {
    const { data } = await authhost.post<RolesGroup[]>(
      ApiEndPoints.Roles.newRolesGroup,
      rolesGroup,
    )
    return {
      data,
      ...handleApiSuccess('Новая группа ролей добавлена'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новую группу ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteRolesGroup = createAsyncThunk<
  WithMessage<RolesGroup[]>,
  string[],
  { rejectValue: string }
>('role/deleteRolesGroup', async (selectedRolesGroup: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<RolesGroup[]>(
      ApiEndPoints.Roles.deleteRolesGroup,
      { selectedRolesGroup },
    )
    return {
      data,
      ...handleApiSuccess('Группа ролей перемещены в архив'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить группу ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeRolesGroup = createAsyncThunk<
  WithMessage<RolesGroup[]>,
  ChangeRolesGroup,
  { rejectValue: string }
>(
  'role/changeRolesGroup',
  async ({ selectedRoles, activeRolesGroup }: ChangeRolesGroup, thunkAPI) => {
    try {
      const { data } = await authhost.post<RolesGroup[]>(
        ApiEndPoints.Roles.changeRolesGroup,
        {
          selectedRoles,
          activeRolesGroup,
        },
      )
      return {
        data,
        ...handleApiSuccess('Группа ролей изменена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить группу ролей: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeNameRolesGroup = createAsyncThunk<
  WithMessage<RolesGroup[]>,
  ChangeNameRolesGroup,
  { rejectValue: string }
>('role/changeNameRolesGroup', async (arg: ChangeNameRolesGroup, thunkAPI) => {
  try {
    const { data } = await authhost.post<RolesGroup[]>(
      ApiEndPoints.Roles.changeNameRolesGroup,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Название группы ролей изменено'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить название группы ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getRolesGroupByID = createAsyncThunk<
  RolesGroup,
  string,
  { rejectValue: string }
>('user/getRolesGroupByID', async (id: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<RolesGroup>(
      ApiEndPoints.Roles.getRolesGroupByID,
      { id },
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по списку ролей: ',
      thunkAPI.rejectWithValue,
    )
  }
})
