import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  TypicalMalfunctions,
  ChangeTypicalMalfunction,
  ClassifierEquipment,
} from 'store/slices/classifier/interfaces'
import { ApiEndPoints, authhost } from 'api/config'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getTypicalMalfunctions = createAsyncThunk<
  WithoutMessage<TypicalMalfunctions[]>,
  void,
  { rejectValue: string }
>('classifier/getTypicalMalfunctions', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<TypicalMalfunctions[]>(
      ApiEndPoints.Classifier.getTypicalMalfunctions,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по списку типовых неисправностей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getTypicalMalfunctionsById = createAsyncThunk<
  WithoutMessage<TypicalMalfunctions[]>,
  string,
  { rejectValue: string }
>(
  'classifier/getTypicalMalfunctionsById',
  async (id_equipment: string, thunkAPI) => {
    try {
      const { data } = await authhost.post<TypicalMalfunctions[]>(
        ApiEndPoints.Classifier.getTypicalMalfunctionsById,
        { id_equipment },
      )
      return { data }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось получить данные по списку типовых неисправностей: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const newTypicalMalfunction = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  TypicalMalfunctions,
  { rejectValue: string }
>(
  'classifier/newTypicalMalfunction',
  async (newTypicalMalfunction: TypicalMalfunctions, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.newTypicalMalfunction,
        newTypicalMalfunction,
      )
      return {
        data,
        ...handleApiSuccess('Новая типовая неисправность добавлена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось создать новую типовую неисправность: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteTypicalMalfunction = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  string[],
  { rejectValue: string }
>(
  'classifier/deleteTypicalMalfunction',
  async (selectedtypicalMalfunctions: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.deleteTypicalMalfunction,
        { selectedtypicalMalfunctions },
      )
      return {
        data,
        ...handleApiSuccess('Типовая неисправность удалена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить типовую неисправность: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeTypicalMalfunction = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  ChangeTypicalMalfunction,
  { rejectValue: string }
>(
  'classifier/changeTypicalMalfunction',
  async ({ typicalMalfunction, id }: ChangeTypicalMalfunction, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.changeTypicalMalfunction,
        { typicalMalfunction, id },
      )
      return { data, ...handleApiSuccess('Типовая неисправность изменена!') }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить типовую неисправность: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
