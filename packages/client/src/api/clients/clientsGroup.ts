import { WithoutMessage } from './../interfaces'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ClientsGroup,
  ChangeClientsGroup,
} from 'store/slices/clients/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage } from 'api/interfaces'

export const getClientGroups = createAsyncThunk<
  WithoutMessage<ClientsGroup[]>,
  void,
  { rejectValue: string }
>('client/getClientGroups', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<ClientsGroup[]>(
      ApiEndPoints.Clients.getClientGroups,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по группе клиентов: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newClientGroup = createAsyncThunk<
  WithMessage<ClientsGroup[]>,
  ClientsGroup,
  { rejectValue: string }
>('client/newClientGroup', async (clientGroup: ClientsGroup, thunkAPI) => {
  try {
    const { data } = await authhost.post<ClientsGroup[]>(
      ApiEndPoints.Clients.newClientGroup,
      clientGroup,
    )
    return {
      data,
      ...handleApiSuccess('Новая группа клиентов добавлена!'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новую группу клиентов: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteClientGroup = createAsyncThunk<
  WithMessage<ClientsGroup[]>,
  string[],
  { rejectValue: string }
>(
  'client/deleteClientGroup',
  async (selectedClientsGroup: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<ClientsGroup[]>(
        ApiEndPoints.Clients.deleteClientGroup,
        {
          selectedClientsGroup,
        },
      )
      return {
        data,
        ...handleApiSuccess('Группа клиентов удалена!'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить группу клиентов: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeClientGroup = createAsyncThunk<
  WithMessage<ClientsGroup[]>,
  ChangeClientsGroup,
  { rejectValue: string }
>(
  'client/changeClientGroup',
  async ({ groupName, clients, id }: ChangeClientsGroup, thunkAPI) => {
    try {
      const { data } = await authhost.post<ClientsGroup[]>(
        ApiEndPoints.Clients.changeClientGroup,
        {
          groupName,
          clients,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Группа клиентов изменена!'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить группу клиентов: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
