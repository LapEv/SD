import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { SLA, ChangeSLA, AddSLA } from 'store/slices/sla/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getSLA = createAsyncThunk('sla/getSLA', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<SLA[]>(ApiEndPoints.SLA.getSLA)
    return data
  } catch (error) {
    if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
      return thunkAPI.rejectWithValue(
        `Не удалось получить данные по SLA: \n${
          error.response?.data.message ?? error.response?.data
        }`,
      )
    } else {
      console.error(error)
    }
  }
})

export const newSLA = createAsyncThunk(
  'sla/newSLA',
  async (sla: AddSLA, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.newSLA, sla)
      return {
        data,
        message: {
          text: 'Новый SLA добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый SLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteSLA = createAsyncThunk(
  'sla/deleteSLA',
  async (selectedSLA: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.deleteSLA, {
        selectedSLA,
      })
      return {
        data,
        message: {
          text: 'SLA удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить SLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeSLA = createAsyncThunk(
  'sla/changeSLA',
  async (
    { sla, id, days, time, timeStart, timeEnd, id_typeOfWork }: ChangeSLA,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.SLA.changeSLA, {
        sla,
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
          text: 'SLA изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить SLA: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
