import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { SLA, ChangeSLA, NewSLA } from 'store/slices/sla/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getSLA = createAsyncThunk<
  WithoutMessage<SLA[]>,
  void,
  { rejectValue: string }
>('sla/getSLA', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<SLA[]>(ApiEndPoints.SLA.getSLA)
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по SLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newSLA = createAsyncThunk<
  WithMessage<SLA[]>,
  NewSLA,
  { rejectValue: string }
>('sla/newSLA', async (sla: NewSLA, thunkAPI) => {
  try {
    const { data } = await authhost.post<SLA[]>(ApiEndPoints.SLA.newSLA, sla)
    return {
      data,
      ...handleApiSuccess('Новый SLA добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый SLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteSLA = createAsyncThunk<
  WithMessage<SLA[]>,
  string[],
  { rejectValue: string }
>('sla/deleteSLA', async (selectedSLA: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<SLA[]>(ApiEndPoints.SLA.deleteSLA, {
      selectedSLA,
    })
    return {
      data,
      ...handleApiSuccess('SLA удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить SLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeSLA = createAsyncThunk<
  WithMessage<SLA[]>,
  ChangeSLA,
  { rejectValue: string }
>('sla/changeSLA', async (arg: ChangeSLA, thunkAPI) => {
  try {
    const { data } = await authhost.post<SLA[]>(ApiEndPoints.SLA.changeSLA, arg)
    return {
      data,
      ...handleApiSuccess('SLA изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить SLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})
