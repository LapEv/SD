import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  TypesCompletedWork,
  AddTypesCompletedWork,
  ChangeTypesCompletedWork,
} from 'store/slices/incidents/interfaces'
import { WithMessage, WithoutMessage } from 'api/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'

export const getTypesCompletedWork = createAsyncThunk<
  WithoutMessage<TypesCompletedWork[]>,
  void,
  { rejectValue: string }
>('incidents/getTypesCompletedWork', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<TypesCompletedWork[]>(
      ApiEndPoints.INC.getTypesCompletedWork,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по типам выполненных работ: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newTypeCompletedWork = createAsyncThunk<
  WithMessage<TypesCompletedWork[]>,
  AddTypesCompletedWork,
  { rejectValue: string }
>(
  'incidents/newTypeCompletedWork',
  async (typeCompletedWork: AddTypesCompletedWork, thunkAPI) => {
    try {
      const { data } = await authhost.post<TypesCompletedWork[]>(
        ApiEndPoints.INC.newTypeCompletedWork,
        typeCompletedWork,
      )
      return {
        data,
        ...handleApiSuccess('Новый тип выполненных работ добавлен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось создать новый тип выполненных работ: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteTypesCompletedWork = createAsyncThunk<
  WithMessage<TypesCompletedWork[]>,
  string[],
  { rejectValue: string }
>(
  'incidents/deleteTypesCompletedWork',
  async (selectedTypeCompletedWork: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<TypesCompletedWork[]>(
        ApiEndPoints.INC.deleteTypesCompletedWork,
        {
          selectedTypeCompletedWork,
        },
      )
      return {
        data,
        ...handleApiSuccess('Типы выполненных работ удалены'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить типы выполненных работ: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeTypesCompletedWork = createAsyncThunk<
  WithMessage<TypesCompletedWork[]>,
  ChangeTypesCompletedWork,
  { rejectValue: string }
>(
  'incidents/changeTypesCompletedWork',
  async ({ typeCompletedWork, id }: ChangeTypesCompletedWork, thunkAPI) => {
    try {
      const { data } = await authhost.post<TypesCompletedWork[]>(
        ApiEndPoints.INC.changeTypesCompletedWork,
        {
          typeCompletedWork,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Тип выполненных работ изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить тип выполненных работ: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
