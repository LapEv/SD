import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints, authFileHost } from 'api/config'
import {
  Clients,
  ChangeClient,
  AvatarClientProps,
} from 'store/slices/clients/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getClients = createAsyncThunk<
  WithoutMessage<Clients[]>,
  void,
  { rejectValue: string }
>('client/getClients', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Clients[]>(
      ApiEndPoints.Clients.getClients,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по клиентам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newClient = createAsyncThunk<
  WithMessage<Clients[]>,
  Clients,
  { rejectValue: string }
>('client/newClient', async (client: Clients, thunkAPI) => {
  try {
    const { data } = await authhost.post<Clients[]>(
      ApiEndPoints.Clients.newClient,
      client,
    )
    return {
      data,
      ...handleApiSuccess('Новый клиент добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать нового клиента: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteClient = createAsyncThunk<
  WithMessage<Clients[]>,
  string[],
  { rejectValue: string }
>('client/deleteClient', async (selectedClients: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Clients[]>(
      ApiEndPoints.Clients.deleteClient,
      {
        selectedClients,
      },
    )
    return {
      data,
      ...handleApiSuccess('Клиенты удалены!'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить клиентов: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeClient = createAsyncThunk<
  WithMessage<Clients[]>,
  ChangeClient,
  { rejectValue: string }
>('client/changeClient', async (_data: ChangeClient, thunkAPI) => {
  try {
    const { data } = await authhost.post<Clients[]>(
      ApiEndPoints.Clients.changeClient,
      _data,
    )
    return { data, ...handleApiSuccess('Клиент изменен!') }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить клиента: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeClientAvatar = createAsyncThunk<
  WithMessage<Clients[]>,
  AvatarClientProps,
  { rejectValue: string }
>(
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
      const { data } = await authFileHost.post<Clients[]>(
        ApiEndPoints.Files.uploadClientAvatars,
        formData,
      )
      return {
        data,
        ...handleApiSuccess('Новая аватарка клиента успешно сохранена'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось обновить аватар клиента: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteClientAvatar = createAsyncThunk<
  WithMessage<Clients[]>,
  string,
  { rejectValue: string }
>('client/deleteClientAvatar', async (id: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<Clients[]>(
      ApiEndPoints.Files.deleteClientAvatar,
      { id },
    )
    return { data, ...handleApiSuccess('Аватарка удалена!') }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить аватар пользователя: ',
      thunkAPI.rejectWithValue,
    )
  }
})
