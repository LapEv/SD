import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { Regions, ChangeRegion } from 'store/slices/addresses/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getRegions = createAsyncThunk<
  WithoutMessage<Regions[]>,
  void,
  { rejectValue: string }
>('addresses/getRegions', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Regions[]>(
      ApiEndPoints.Addresses.getRegions,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по регионам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newRegion = createAsyncThunk<
  WithMessage<Regions[]>,
  Regions,
  { rejectValue: string }
>('addresses/newRegion', async (region: Regions, thunkAPI) => {
  try {
    const { data } = await authhost.post<Regions[]>(
      ApiEndPoints.Addresses.newRegion,
      region,
    )
    return {
      data,
      ...handleApiSuccess('Новый регион добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый регион: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteRegion = createAsyncThunk<
  WithMessage<Regions[]>,
  string[],
  { rejectValue: string }
>('addresses/deleteRegion', async (selectedRegions: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Regions[]>(
      ApiEndPoints.Addresses.deleteRegion,
      { selectedRegions },
    )
    return {
      data,
      ...handleApiSuccess('Регионы удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить регионы: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeRegion = createAsyncThunk<
  WithMessage<Regions[]>,
  ChangeRegion,
  { rejectValue: string }
>(
  'addresses/changeRegion',
  async ({ newRegion: region, id }: ChangeRegion, thunkAPI) => {
    try {
      const { data } = await authhost.post<Regions[]>(
        ApiEndPoints.Addresses.changeRegion,
        {
          newRegion: region,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Регион изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить регион: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
