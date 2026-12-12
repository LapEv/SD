import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  AddINC,
  AnswerGetINC,
  GetINCsByParams,
  ChangeResponsible,
  ChangeExecutor,
  ChangeStatus,
  ChangeINC,
  ChangeINCAddFiles,
} from 'store/slices/incidents/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getINC = createAsyncThunk(
  'incidents/getINC',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<AnswerGetINC>(ApiEndPoints.INC.getINC)
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по инцидентам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const getINCs = createAsyncThunk(
  'incidents/getINCs',
  async (params: GetINCsByParams, thunkAPI) => {
    try {
      const { data } = await authhost.get<AnswerGetINC>(
        ApiEndPoints.INC.getINCs,
        {
          params: { params },
        },
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по инцидентам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const getINCsByDate = createAsyncThunk(
  'incidents/getINCsByDate',
  async (endDate: Date, thunkAPI) => {
    try {
      const { data } = await authhost.get<AnswerGetINC>(
        ApiEndPoints.INC.getINCsByDate,
        { params: { endDate } },
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по инцидентам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newINC = createAsyncThunk(
  'incidents/newINC',
  async (inc: AddINC, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.INC.newINC, inc)
      return {
        data,
        message: {
          text: 'Новый инцидент добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый инцидент: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeExecutorSVR = createAsyncThunk(
  'incidents/changeExecutorSVR',
  async (_data: ChangeExecutor, thunkAPI) => {
    try {
      await authhost.post(ApiEndPoints.INC.changeExecutor, _data)
      return {
        message: {
          text: _data.id_incExecutor.length
            ? `${_data.incident}: Назначен исполнитель "${_data.executor}"`
            : `${_data.incident}: Удален исполнитель!`,
          type: _data.id_incExecutor.length ? 'success' : 'info',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось назначить исполнителя: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeResponsibleSVR = createAsyncThunk(
  'incidents/changeResponsibleSVR',
  async (_data: ChangeResponsible, thunkAPI) => {
    try {
      await authhost.post(ApiEndPoints.INC.changeResponsible, _data)
      return {
        message: {
          text: _data.id_incResponsible.length
            ? `${_data.incident}: Назначен ответственный "${_data.responsible}"`
            : `${_data.incident}: Удален ответственный!`,
          type: _data.id_incResponsible.length ? 'success' : 'info',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось назначить ответственного: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeStatusSVR = createAsyncThunk(
  'incidents/changeStatusSVR',
  async (_data: ChangeStatus, thunkAPI) => {
    try {
      await authhost.post(ApiEndPoints.INC.changeStatus, _data)
      return {
        message: {
          text: `${_data.incident}: Назначен статус "${_data.status}"`,
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить статус: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeINC = createAsyncThunk(
  'incidents/changeINC',
  async (dataINC: ChangeINC, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.INC.changeINC, dataINC)
      return {
        data,
        message: {
          text: 'Инцидент изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить инцидент: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeINCAddFiles = createAsyncThunk(
  'incidents/changeINCAddFiles',
  async (dataINC: ChangeINCAddFiles, thunkAPI) => {
    try {
      const { data } = await authhost.post<AnswerGetINC>(
        ApiEndPoints.INC.changeINCAddFiles,
        dataINC,
      )
      return {
        data,
        message: {
          text: 'Акты добавлены!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось добавить акты: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const checkForCloseINC = createAsyncThunk(
  'incidents/checkForCloseINC',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get(ApiEndPoints.INC.checkForCloseINC)
      return {
        data,
        message: {
          text: 'Автозакртыие инцидентов по истечению срока завершена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось закрыть инциденты по истечениб срока!: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
