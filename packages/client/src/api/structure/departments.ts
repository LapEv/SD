import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ChangeNameDepartment,
  Department,
  NewDepartment,
} from 'store/slices/structure/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getDepartments = createAsyncThunk<
  WithoutMessage<Department[]>,
  void,
  { rejectValue: string }
>('structure/getDepartments', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Department[]>(
      ApiEndPoints.Structure.getDepartments,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по отделам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newDepartment = createAsyncThunk<
  WithMessage<Department[]>,
  NewDepartment,
  { rejectValue: string }
>('structure/newDepartment', async (arg: NewDepartment, thunkAPI) => {
  try {
    const { data } = await authhost.post<Department[]>(
      ApiEndPoints.Structure.newDepartment,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Новый отдел добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый отдел: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteDepartment = createAsyncThunk<
  WithMessage<Department[]>,
  string[],
  { rejectValue: string }
>(
  'structure/deleteDepartment',
  async (selectedDepartments: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<Department[]>(
        ApiEndPoints.Structure.updateDepartment,
        { selectedDepartments },
      )
      return {
        data,
        ...handleApiSuccess('Отделы перемещены в архив'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить отдел: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeNameDepartment = createAsyncThunk<
  WithMessage<Department[]>,
  ChangeNameDepartment,
  { rejectValue: string }
>(
  'structure/changeNameDepartment',
  async (arg: ChangeNameDepartment, thunkAPI) => {
    try {
      const { data } = await authhost.post<Department[]>(
        ApiEndPoints.Structure.changeNameDepartment,
        arg,
      )
      return {
        data,
        ...handleApiSuccess('Название отдела изменено'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить название отдела: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
