import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints, authFileHost } from 'api/config'
import {
  Clients,
  ChangeClient,
  AvatarClientProps,
} from 'store/slices/clients/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getClients = createAsyncThunk(
  'client/getClients',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<Clients[]>(
        ApiEndPoints.Clients.getClients,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по клиентам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newClient = createAsyncThunk(
  'client/newClient',
  async (client: Clients, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Clients.newClient,
        client,
      )
      return {
        data,
        message: {
          text: 'Новый клиент добавлен',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать нового клиента: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteClient = createAsyncThunk(
  'client/deleteClient',
  async (selectedClients: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.Clients.deleteClient, {
        selectedClients,
      })
      return {
        data,
        message: {
          text: 'Клиенты удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить клиентов: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeClient = createAsyncThunk(
  'client/changeClient',
  async (_data: ChangeClient, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Clients.changeClient,
        _data,
      )
      return {
        data,
        message: {
          text: 'Клиент изменен!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить клиента: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeClientAvatar = createAsyncThunk(
  'client/changeClientAvatar',
  async (
    { id_avatarClientFiles, selectedFile, id }: AvatarClientProps,
    thunkAPI,
  ) => {
    try {
      const formData = new FormData()
      formData.append('file', selectedFile.info as File)
      formData.append('id', id)
      formData.append('fileName', selectedFile?.info?.name as string)
      formData.append('id_avatarClientFiles', id_avatarClientFiles)
      const { data } = await authFileHost.post(
        ApiEndPoints.Files.uploadClientAvatars,
        formData,
      )
      return {
        data,
        message: {
          text: 'Новая аватарка клиента успешно сохранена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось обновить аватар клиента: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteClientAvatar = createAsyncThunk(
  'client/deleteClientAvatar',
  async (id: string, thunkAPI) => {
    try {
      const { data } = await authFileHost.post(
        ApiEndPoints.Files.deleteClientAvatar,
        { id },
      )
      return {
        data,
        message: {
          text: 'Аватарка удалена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось обновить аватар пользователя: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
