import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ClassifierModels,
  ChangeClassifierModel,
  ChangeModelsInTypicalMalfunction,
} from 'store/slices/classifier/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getClassifierModels = createAsyncThunk(
  'classifier/getClassifierModels',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<ClassifierModels[]>(
        ApiEndPoints.Classifier.getClassifierModels,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по списку моделей: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const getClassifierModelsById = createAsyncThunk(
  'classifier/getClassifierModelsById',
  async (id_equipment: string, thunkAPI) => {
    try {
      const { data } = await authhost.post<ClassifierModels[]>(
        ApiEndPoints.Classifier.getClassifierModelsById,
        { id_equipment },
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по списку моделей: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newClassifierModel = createAsyncThunk(
  'classifier/newClassifierModel',
  async (model: ClassifierModels, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.newClassifierModel,
        model,
      )
      return {
        data,
        message: {
          text: 'Новый модель добавлена',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новую модель: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteClassifierModel = createAsyncThunk(
  'classifier/deleteClassifierModel',
  async (selectedClassifierModels: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.deleteClassifierModel,
        { selectedClassifierModels },
      )
      return {
        data,
        message: {
          text: 'Модель удалена',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить модель: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeClassifierModel = createAsyncThunk(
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
        message: {
          text: 'Модель изменена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить модель: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeModelsInTypicalMalfunction = createAsyncThunk(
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
        message: {
          text: 'Модель изменена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить модель: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
