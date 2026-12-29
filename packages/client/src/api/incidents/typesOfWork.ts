import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  TypesOfWork,
  AddTypesOfWork,
  ChangeTypesOfWork,
} from 'store/slices/incidents/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getTypesOfWork = createAsyncThunk<
  WithoutMessage<TypesOfWork[]>,
  void,
  { rejectValue: string }
>('incidents/getTypesOfWork', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<TypesOfWork[]>(
      ApiEndPoints.INC.getTypesOfWork,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по типам работ: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newTypeOfWork = createAsyncThunk<
  WithMessage<TypesOfWork[]>,
  AddTypesOfWork,
  { rejectValue: string }
>('incidents/newTypeOfWork', async (typeOfWork: AddTypesOfWork, thunkAPI) => {
  try {
    const { data } = await authhost.post<TypesOfWork[]>(
      ApiEndPoints.INC.newTypeOfWork,
      typeOfWork,
    )
    return {
      data,
      ...handleApiSuccess('Новый тип работ добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый тип работ: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteTypesOfWork = createAsyncThunk<
  WithMessage<TypesOfWork[]>,
  string[],
  { rejectValue: string }
>(
  'incidents/deleteTypesOfWork',
  async (selectedTypesOfWork: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<TypesOfWork[]>(
        ApiEndPoints.INC.deleteTypesOfWork,
        {
          selectedTypesOfWork,
        },
      )
      return {
        data,
        ...handleApiSuccess('Типы работ удалены'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить типы работ: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeTypesOfWork = createAsyncThunk<
  WithMessage<TypesOfWork[]>,
  ChangeTypesOfWork,
  { rejectValue: string }
>(
  'incidents/changeTypesOfWork',
  async ({ typeOfWork, id }: ChangeTypesOfWork, thunkAPI) => {
    try {
      const { data } = await authhost.post<TypesOfWork[]>(
        ApiEndPoints.INC.changeTypesOfWork,
        {
          typeOfWork,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Тип работ изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить тип работ: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
