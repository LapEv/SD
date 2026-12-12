import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { Addresses, СhangeAddress } from 'store/slices/addresses/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getAddresses = createAsyncThunk(
  'addresses/getAddresses',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<Addresses[]>(
        ApiEndPoints.Addresses.getAddresses,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по адресам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newAddress = createAsyncThunk(
  'addresses/newAddress',
  async (address: Addresses, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.newAddress,
        address,
      )
      return {
        data,
        message: { text: 'Новый адрес добавлен', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый адрес: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newAddressForObject = createAsyncThunk(
  'addresses/newAddressForObject',
  async (address: Addresses, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.newAddressForObject,
        address,
      )
      return {
        data,
        message: { text: 'Новый адрес добавлен', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый адрес: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteAddress = createAsyncThunk(
  'addresses/deleteAddress',
  async (selectedAddresses: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.deleteAddress,
        { selectedAddresses },
      )
      return {
        data,
        message: { text: 'Адреса удалены', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `е удалось удалить адреса: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeAddress = createAsyncThunk(
  'addresses/changeAddress',
  async ({ newAddress, id }: СhangeAddress, thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Addresses.changeAddress,
        {
          newAddress,
          id,
        },
      )
      return {
        data,
        message: { text: 'Адрес изменен!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить адрес: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
