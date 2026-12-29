import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { OLA, ChangeOLA, NewOLA } from 'store/slices/sla/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getOLA = createAsyncThunk<
  WithoutMessage<OLA[]>,
  void,
  { rejectValue: string }
>('sla/getOLA', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<OLA[]>(ApiEndPoints.SLA.getOLA)
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по OLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newOLA = createAsyncThunk<
  WithMessage<OLA[]>,
  NewOLA,
  { rejectValue: string }
>('sla/newOLA', async (ola: NewOLA, thunkAPI) => {
  try {
    const { data } = await authhost.post<OLA[]>(ApiEndPoints.SLA.newOLA, ola)
    return {
      data,
      ...handleApiSuccess('Новый OLA добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый OLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteOLA = createAsyncThunk<
  WithMessage<OLA[]>,
  string[],
  { rejectValue: string }
>('sla/deleteOLA', async (selectedOLA: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<OLA[]>(ApiEndPoints.SLA.deleteOLA, {
      selectedOLA,
    })
    return {
      data,
      ...handleApiSuccess('OLA удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить OLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeOLA = createAsyncThunk<
  WithMessage<OLA[]>,
  ChangeOLA,
  { rejectValue: string }
>('sla/changeOLA', async (arg: ChangeOLA, thunkAPI) => {
  try {
    const { data } = await authhost.post<OLA[]>(ApiEndPoints.SLA.changeOLA, arg)
    return {
      data,
      ...handleApiSuccess('OLA изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить OLA: ',
      thunkAPI.rejectWithValue,
    )
  }
})
