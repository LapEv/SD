import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage } from 'api/interfaces'
import {
  Clients,
  IClientContact,
  INewClientContact,
} from 'store/slices/clients/interfaces'

export const newContact = createAsyncThunk<
  WithMessage<Clients[]>,
  INewClientContact,
  { rejectValue: string }
>('client/newContact', async (contact: INewClientContact, thunkAPI) => {
  try {
    const { data } = await authhost.post<Clients[]>(
      ApiEndPoints.Contacts.newContact,
      contact,
    )
    return {
      data,
      ...handleApiSuccess('Новый контакт добавлен!'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый контакт: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeContact = createAsyncThunk<
  WithMessage<IClientContact[]>,
  IClientContact[],
  { rejectValue: string }
>('contact/changeContact', async (_data: IClientContact[], thunkAPI) => {
  try {
    const { data } = await authhost.post<IClientContact[]>(
      ApiEndPoints.Contacts.changeContact,
      _data,
    )
    return {
      data,
      ...handleApiSuccess('Контакт изменен!'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить контакт: ',
      thunkAPI.rejectWithValue,
    )
  }
})
