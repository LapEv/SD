import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ChangeNameDivision,
  Division,
  NewDivision,
} from 'store/slices/structure/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getDivisions = createAsyncThunk<
  WithoutMessage<Division[]>,
  void,
  { rejectValue: string }
>('structure/getDivisions', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Division[]>(
      ApiEndPoints.Structure.getDivisions,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по дивизионам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newDivision = createAsyncThunk<
  WithMessage<Division[]>,
  NewDivision,
  { rejectValue: string }
>('structure/newDivision', async (arg: NewDivision, thunkAPI) => {
  try {
    const { data } = await authhost.post<Division[]>(
      ApiEndPoints.Structure.newDivision,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Новый дивизион добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый дивизион: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteDivision = createAsyncThunk<
  WithMessage<Division[]>,
  string[],
  { rejectValue: string }
>('structure/deleteDivision', async (selectedDivisions: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Division[]>(
      ApiEndPoints.Structure.updateDivision,
      { selectedDivisions },
    )
    return {
      data,
      ...handleApiSuccess('Дивизионы перемещены в архив'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить дивизион: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeNameDivision = createAsyncThunk<
  WithMessage<Division[]>,
  ChangeNameDivision,
  { rejectValue: string }
>('structure/changeNameDivision', async (arg: ChangeNameDivision, thunkAPI) => {
  try {
    const { data } = await authhost.post<Division[]>(
      ApiEndPoints.Structure.changeNameDivision,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Название дивизиона изменено'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить название дивизиона: ',
      thunkAPI.rejectWithValue,
    )
  }
})
