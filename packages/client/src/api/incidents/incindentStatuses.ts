import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  INCStatuses,
  AddINCStatuses,
  ChangeINCStatuses,
  ChangeINCStateStatuses,
} from 'store/slices/incidents/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getIncidentStatuses = createAsyncThunk<
  WithoutMessage<INCStatuses[]>,
  void,
  { rejectValue: string }
>('incidents/getIncidentStatuses', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<INCStatuses[]>(
      ApiEndPoints.INC.getIncidentStatuses,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по статусам инцидентов: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newIncidentStatuses = createAsyncThunk<
  WithMessage<INCStatuses[]>,
  AddINCStatuses,
  { rejectValue: string }
>(
  'incidents/newIncidentStatuses',
  async ({ statusINC, stateNumber }: AddINCStatuses, thunkAPI) => {
    try {
      const { data } = await authhost.post<INCStatuses[]>(
        ApiEndPoints.INC.newIncidentStatuses,
        { statusINC, stateNumber },
      )
      return {
        data,
        ...handleApiSuccess('Новый статус инцидента добавлен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось создать новый статус инцидента: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteIncidentStatuses = createAsyncThunk<
  WithMessage<INCStatuses[]>,
  string[],
  { rejectValue: string }
>(
  'incidents/deleteIncidentStatuses',
  async (selectedINCStatuses: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post<INCStatuses[]>(
        ApiEndPoints.INC.deleteIncidentStatuses,
        {
          selectedINCStatuses,
        },
      )
      return {
        data,
        ...handleApiSuccess('Статусы инцидента удалены'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось удалить статус инцидента: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeIncidentStatuses = createAsyncThunk<
  WithMessage<INCStatuses[]>,
  ChangeINCStatuses,
  { rejectValue: string }
>(
  'incidents/changeIncidentStatuses',
  async ({ statusINC, id }: ChangeINCStatuses, thunkAPI) => {
    try {
      const { data } = await authhost.post<INCStatuses[]>(
        ApiEndPoints.INC.changeIncidentStatuses,
        {
          statusINC,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Статус инцидента изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить статус инцидента: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeStateIncidentStatuses = createAsyncThunk<
  WithMessage<INCStatuses[]>,
  ChangeINCStateStatuses[],
  { rejectValue: string }
>(
  'incidents/changeStateIncidentStatuses',
  async (dataINCStatuses: ChangeINCStateStatuses[], thunkAPI) => {
    try {
      const { data } = await authhost.post<INCStatuses[]>(
        ApiEndPoints.INC.changeStateIncidentStatuses,
        dataINCStatuses,
      )
      return {
        data,
        ...handleApiSuccess('Порядок статусов инцидента изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить порядок статусов инцидента: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
