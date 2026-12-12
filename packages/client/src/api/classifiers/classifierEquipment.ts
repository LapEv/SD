import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ClassifierEquipment,
  ChangeClassifierEquipment,
} from 'store/slices/classifier/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getClassifierEquipments = createAsyncThunk(
  'classifier/getClassifierEquipments',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<ClassifierEquipment[]>(
        ApiEndPoints.Classifier.getClassifierEquipments,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по класиффикатору оборудования: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newClassifierEquipment = createAsyncThunk(
  'classifier/newClassifierEquipment',
  async (equipment: ClassifierEquipment, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.newClassifierEquipment,
        equipment,
      )
      return {
        data,
        message: {
          text: 'Новый классификатор оборудования добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый классификатор оборудования: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteClassifierEquipment = createAsyncThunk(
  'classifier/deleteClassifierEquipment',
  async (selectedClassifierEquipments: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.deleteClassifierEquipment,
        { selectedClassifierEquipments },
      )
      return {
        data,
        message: {
          text: 'Классификатор оборудования удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить классификатор оборудования: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeClassifierEquipment = createAsyncThunk(
  'classifier/changeClassifierEquipment',
  async ({ equipment, id }: ChangeClassifierEquipment, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.changeClassifierEquipment,
        { equipment, id },
      )
      return {
        data,
        message: {
          text: 'Классификатор оборудования изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить классификатор оборудования: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
