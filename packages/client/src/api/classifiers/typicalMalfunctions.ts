import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  TypicalMalfunctions,
  ChangeTypicalMalfunction,
} from 'store/slices/classifier/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'
import { ApiEndPoints, authhost } from 'api/config'

export const getTypicalMalfunctions = createAsyncThunk(
  'classifier/getTypicalMalfunctions',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<TypicalMalfunctions[]>(
        ApiEndPoints.Classifier.getTypicalMalfunctions,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по списку типовых неисправностей: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const getTypicalMalfunctionsById = createAsyncThunk(
  'classifier/getTypicalMalfunctionsById',
  async (id_equipment: string, thunkAPI) => {
    try {
      const { data } = await authhost.post<TypicalMalfunctions[]>(
        ApiEndPoints.Classifier.getTypicalMalfunctionsById,
        { id_equipment },
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по списку типовых неисправностей: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newTypicalMalfunction = createAsyncThunk(
  'classifier/newTypicalMalfunction',
  async (newTypicalMalfunction: TypicalMalfunctions, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.newTypicalMalfunction,
        newTypicalMalfunction,
      )
      return {
        data,
        message: {
          text: 'Новая типовая неисправность добавлена',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новую типовую неисправность: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteTypicalMalfunction = createAsyncThunk(
  'classifier/deleteTypicalMalfunction',
  async (selectedtypicalMalfunctions: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.deleteTypicalMalfunction,
        { selectedtypicalMalfunctions },
      )
      return {
        data,
        message: {
          text: 'Типовая  неисправность удалена',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить типоваю неисправность: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeTypicalMalfunction = createAsyncThunk(
  'classifier/changeTypicalMalfunction',
  async ({ typicalMalfunction, id }: ChangeTypicalMalfunction, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Classifier.changeTypicalMalfunction,
        { typicalMalfunction, id },
      )
      return {
        data,
        message: {
          text: 'Типовая неисправность изменена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить типовую неисправность: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
