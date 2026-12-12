import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ClientsGroup,
  ChangeClientsGroup,
} from 'store/slices/clients/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getClientGroups = createAsyncThunk(
  'client/getClientGroups',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<ClientsGroup[]>(
        ApiEndPoints.Clients.getClientGroups,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по группе клиентов: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newClientGroup = createAsyncThunk(
  'client/newClientGroup',
  async (clientGroup: ClientsGroup, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Clients.newClientGroup,
        clientGroup,
      )
      return {
        data,
        message: {
          text: 'Новая группа клиентов добавлена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новую группу клиентов: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteClientGroup = createAsyncThunk(
  'client/deleteClientGroup',
  async (selectedClientsGroup: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Clients.deleteClientGroup,
        {
          selectedClientsGroup,
        },
      )
      return {
        data,
        message: {
          text: 'Группа клиентов удалены',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить группу клиентов: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeClientGroup = createAsyncThunk(
  'client/changeClientGroup',
  async ({ groupName, clients, id }: ChangeClientsGroup, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Clients.changeClientGroup,
        {
          groupName,
          clients,
          id,
        },
      )
      return {
        data,
        message: {
          text: 'Группа клиентов изменена!',
          type: 'success',
        },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить группу клиентов: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
