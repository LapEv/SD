import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'
import {
  ClassifierModels,
  ChangeClassifierModel,
  ChangeModelsInTypicalMalfunction,
  ClassifierEquipment,
  TypicalMalfunctions,
} from 'store/slices/classifier/interfaces'

export const getClassifierModels = createAsyncThunk<
  WithoutMessage<ClassifierModels[]>,
  void,
  { rejectValue: string }
>('classifier/getClassifierModels', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<ClassifierModels[]>(
      ApiEndPoints.Classifier.getClassifierModels,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по списку моделей: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getClassifierModelsById = createAsyncThunk<
  WithoutMessage<ClassifierModels[]>,
  string,
  { rejectValue: string }
>(
  'classifier/getClassifierModelsById',
  async (id_equipment: string, thunkAPI) => {
    try {
      const { data } = await authhost.post<ClassifierModels[]>(
        ApiEndPoints.Classifier.getClassifierModelsById,
        { id_equipment },
      )
      return { data }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось получить данные по списку моделей: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const newClassifierModel = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  ClassifierModels,
  { rejectValue: string }
>(
  'classifier/newClassifierModel',
  async (model: ClassifierModels, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.newClassifierModel,
        model,
      )
      return {
        data,
        ...handleApiSuccess('Новая модель добавлена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось создать новую модель: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteClassifierModel = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  string[],
  { rejectValue: string }
>(
  'classifier/deleteClassifierModel',
  async (selectedClassifierModels: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.deleteClassifierModel,
        { selectedClassifierModels },
      )
      return {
        data,
        ...handleApiSuccess('Модель удалена!'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить модель: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeClassifierModel = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  ChangeClassifierModel,
  { rejectValue: string }
>(
  'classifier/changeClassifierModel',
  async (
    { model, id, selectedTypicalMalfunctions }: ChangeClassifierModel,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.changeClassifierModel,
        { model, id, selectedTypicalMalfunctions },
      )
      return {
        data,
        ...handleApiSuccess('Модель изменена!'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить модель: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeModelsInTypicalMalfunction = createAsyncThunk<
  WithMessage<TypicalMalfunctions[]>,
  ChangeModelsInTypicalMalfunction,
  { rejectValue: string }
>(
  'classifier/changeModelsInTypicalMalfunction',
  async (
    { id_equipment, newTypicalMalfunction }: ChangeModelsInTypicalMalfunction,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.changeModelsInTypicalMalfunction,
        { id_equipment, newTypicalMalfunction },
      )
      return {
        data,
        ...handleApiSuccess('Модель изменена!'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить модель: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
