import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'
import {
  ClassifierEquipment,
  ChangeClassifierEquipment,
} from 'store/slices/classifier/interfaces'

export const getClassifierEquipments = createAsyncThunk<
  WithoutMessage<ClassifierEquipment[]>,
  ClassifierEquipment,
  { rejectValue: string }
>('classifier/getClassifierEquipments', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<ClassifierEquipment[]>(
      ApiEndPoints.Classifier.getClassifierEquipments,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по класификатору оборудования: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newClassifierEquipment = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  ClassifierEquipment,
  { rejectValue: string }
>(
  'classifier/newClassifierEquipment',
  async (equipment: ClassifierEquipment, thunkAPI) => {
    try {
      const { data } = await authhost.post<ClassifierEquipment[]>(
        ApiEndPoints.Classifier.newClassifierEquipment,
        equipment,
      )
      return {
        data,
        ...handleApiSuccess('Новый классификатор оборудования добавлен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось создать новый классификатор оборудования: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteClassifierEquipment = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  string[],
  { rejectValue: string }
>(
  'classifier/deleteClassifierEquipment',
  async (selectedClassifierEquipments: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<ClassifierEquipment[]>(
        ApiEndPoints.Classifier.deleteClassifierEquipment,
        { selectedClassifierEquipments },
      )
      return {
        data,
        ...handleApiSuccess('Классификатор оборудования удален'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить классификатор оборудования: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeClassifierEquipment = createAsyncThunk<
  WithMessage<ClassifierEquipment[]>,
  ChangeClassifierEquipment,
  { rejectValue: string }
>(
  'classifier/changeClassifierEquipment',
  async ({ equipment, id }: ChangeClassifierEquipment, thunkAPI) => {
    try {
      const { data } = await authhost.post<ClassifierEquipment[]>(
        ApiEndPoints.Classifier.changeClassifierEquipment,
        { equipment, id },
      )
      return { data, ...handleApiSuccess('Классификатор оборудования изменён') }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить классификатор оборудования: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
