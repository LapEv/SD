import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { Addresses, ChangeAddress } from 'store/slices/addresses/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getAddresses = createAsyncThunk<
  WithoutMessage<Addresses[]>,
  void,
  { rejectValue: string }
>('addresses/getAddresses', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Addresses[]>(
      ApiEndPoints.Addresses.getAddresses,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по адресам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newAddress = createAsyncThunk<
  WithMessage<Addresses[]>,
  Addresses,
  { rejectValue: string }
>('addresses/newAddress', async (address: Addresses, thunkAPI) => {
  try {
    const { data } = await authhost.post<Addresses[]>(
      ApiEndPoints.Addresses.newAddress,
      address,
    )
    return {
      data,
      ...handleApiSuccess('Новый адрес добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый адрес: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newAddressForObject = createAsyncThunk<
  WithMessage<Addresses>,
  Addresses,
  { rejectValue: string }
>('addresses/newAddressForObject', async (address: Addresses, thunkAPI) => {
  try {
    const { data } = await authhost.post<Addresses>(
      ApiEndPoints.Addresses.newAddressForObject,
      address,
    )
    return {
      data,
      ...handleApiSuccess('Новый адрес для объекта добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый адрес для объекта: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const deleteAddress = createAsyncThunk<
  WithMessage<Addresses[]>,
  string[],
  { rejectValue: string }
>('addresses/deleteAddress', async (selectedAddresses: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Addresses[]>(
      ApiEndPoints.Addresses.deleteAddress,
      { selectedAddresses },
    )
    return {
      data,
      ...handleApiSuccess('Адреса удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить адреса: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeAddress = createAsyncThunk<
  WithMessage<Addresses[]>,
  ChangeAddress,
  { rejectValue: string }
>(
  'addresses/changeAddress',
  async ({ newAddress: address, id }: ChangeAddress, thunkAPI) => {
    try {
      const { data } = await authhost.post<Addresses[]>(
        ApiEndPoints.Addresses.changeAddress,
        {
          newAddress: address,
          id,
        },
      )
      return {
        data,
        ...handleApiSuccess('Адрес изменен'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить адрес: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
