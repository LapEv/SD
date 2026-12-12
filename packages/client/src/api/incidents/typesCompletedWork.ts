import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  TypesCompletedWork,
  AddTypesCompletedWork,
  ChangeTypesCompletedWork,
} from 'store/slices/incidents/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getTypesCompletedWork = createAsyncThunk(
  'incidents/getTypesCompletedWork',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<TypesCompletedWork[]>(
        ApiEndPoints.INC.getTypesCompletedWork,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по типам выполненных работ: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newTypeCompletedWork = createAsyncThunk(
  'incidents/newTypeCompletedWork',
  async (typeCompletedWork: AddTypesCompletedWork, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.INC.newTypeCompletedWork,
        typeCompletedWork,
      )
      return {
        data,
        message: {
          text: 'Новый тип выполненных работ добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый тип выполненных работ: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteTypesCompletedWork = createAsyncThunk(
  'incidents/deleteTypesCompletedWork',
  async (selectedTypeCompletedWork: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.INC.deleteTypesCompletedWork,
        {
          selectedTypeCompletedWork,
        },
      )
      return {
        data,
        message: {
          text: 'Типы выполненных работ удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить типы выполненных работ: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeTypesCompletedWork = createAsyncThunk(
  'incidents/changeTypesCompletedWork',
  async ({ typeCompletedWork, id }: ChangeTypesCompletedWork, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.INC.changeTypesCompletedWork,
        {
          typeCompletedWork,
          id,
        },
      )
      return {
        data,
        message: {
          text: 'Тип выполненных работ изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить тип выполненных работ: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
