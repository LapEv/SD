import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { OLA, ChangeOLA, AddOLA } from 'store/slices/sla/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getOLA = createAsyncThunk('sla/getOLA', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<OLA[]>(ApiEndPoints.SLA.getOLA)
    return data
  } catch (error) {
    if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
      return thunkAPI.rejectWithValue(
        `Не удалось получить данные по OLA: \n${
          error.response?.data.message ?? error.response?.data
        }`,
      )
    } else {
      console.error(error)
    }
  }
})

export const newOLA = createAsyncThunk(
  'sla/newOLA',
  async (ola: AddOLA, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.newOLA, ola)
      return {
        data,
        message: {
          text: 'Новый OLA добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый OLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteOLA = createAsyncThunk(
  'sla/deleteOLA',
  async (selectedOLA: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.deleteOLA, {
        selectedOLA,
      })
      return {
        data,
        message: {
          text: 'OLA удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить OLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeOLA = createAsyncThunk(
  'sla/changeOLA',
  async (
    { ola, id, days, time, timeStart, timeEnd, id_typeOfWork }: ChangeOLA,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.changeOLA, {
        ola,
        id,
        days,
        time,
        timeStart,
        timeEnd,
        id_typeOfWork,
      })
      return {
        data,
        message: {
          text: 'OLA изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить OLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
