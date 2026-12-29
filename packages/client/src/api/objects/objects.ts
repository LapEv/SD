import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { ChangeObject, Objects } from 'store/slices/objects/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getObjects = createAsyncThunk<
  WithoutMessage<Objects[]>,
  void,
  { rejectValue: string }
>('objects/getObjects', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Objects[]>(
      ApiEndPoints.Objects.getObjects,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по объектам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newObject = createAsyncThunk<
  WithMessage<Objects[]>,
  Objects,
  { rejectValue: string }
>('objects/newObject', async (object: Objects, thunkAPI) => {
  try {
    const { data } = await authhost.post<Objects[]>(
      ApiEndPoints.Objects.newObject,
      object,
    )
    return {
      data,
      ...handleApiSuccess('Новый объект добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый объект: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteObjects = createAsyncThunk<
  WithMessage<Objects[]>,
  string[],
  { rejectValue: string }
>('objects/deleteObjects', async (selectedObjects: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Objects[]>(
      ApiEndPoints.Objects.deleteObjects,
      {
        selectedObjects,
      },
    )
    return {
      data,
      ...handleApiSuccess('Объекты удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить объекты: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeObject = createAsyncThunk<
  WithMessage<Objects[]>,
  ChangeObject,
  { rejectValue: string }
>('objects/changeObject', async (arg: ChangeObject, thunkAPI) => {
  try {
    const { data } = await authhost.post<Objects[]>(
      ApiEndPoints.Objects.changeObject,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Объект изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить объект: ',
      thunkAPI.rejectWithValue,
    )
  }
})
