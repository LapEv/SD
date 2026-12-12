import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { Regions, СhangeRegion } from 'store/slices/addresses/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getRegions = createAsyncThunk(
  'addresses/getRegions',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<Regions[]>(
        ApiEndPoints.Addresses.getRegions,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по регионам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newRegion = createAsyncThunk(
  'addresses/newRegion',
  async (region: Regions, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.newRegion,
        region,
      )
      return {
        data,
        message: { text: 'Новый регион добавлен', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый регион: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteRegion = createAsyncThunk(
  'addresses/deleteRegion',
  async (selectedRegions: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.deleteRegion,
        { selectedRegions },
      )
      return {
        data,
        message: { text: 'Регионы удалены', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить регионы: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeRegion = createAsyncThunk(
  'addresses/changeRegion',
  async ({ newRegion, id }: СhangeRegion, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.changeRegion,
        {
          newRegion,
          id,
        },
      )
      return {
        data,
        message: { text: 'Регион изменен!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить регион: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
