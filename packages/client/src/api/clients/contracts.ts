import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ChangeContract,
  Contracts,
  NewContractName,
} from 'store/slices/contracts/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'
import { WithMessage, WithoutMessage } from 'api/interfaces'

export const getContracts = createAsyncThunk<
  WithoutMessage<Contracts[]>,
  void,
  { rejectValue: string }
>('contracts/getContracts', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<Contracts[]>(
      ApiEndPoints.Contracts.getContracts,
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по контрактам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getContractsByClientID = createAsyncThunk<
  WithoutMessage<Contracts[]>,
  string,
  { rejectValue: string }
>('contracts/getContractsByClientID', async (id_client: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<Contracts[]>(
      ApiEndPoints.Contracts.getContractsByClientID,
      { id_client },
    )
    return { data }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить контракты выбранного клиента: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newContract = createAsyncThunk<
  WithMessage<Contracts[]>,
  Contracts,
  { rejectValue: string }
>('contracts/newContract', async (contract: Contracts, thunkAPI) => {
  try {
    const { data } = await authhost.post<Contracts[]>(
      ApiEndPoints.Contracts.newContract,
      contract,
    )
    return {
      data,
      ...handleApiSuccess('Новый контракт добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый контракт: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newContractName = createAsyncThunk<
  WithMessage<Contracts[]>,
  NewContractName,
  { rejectValue: string }
>(
  'contracts/newContractName',
  async ({ contract, id, id_client }: NewContractName, thunkAPI) => {
    try {
      const { data } = await authhost.post<Contracts[]>(
        ApiEndPoints.Contracts.newContractName,
        {
          contract,
          id,
          id_client,
        },
      )
      return {
        data,
        ...handleApiSuccess('Наименование контракта изменено'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось изменить наименование контракта: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const deleteContract = createAsyncThunk<
  WithMessage<Contracts[]>,
  string[],
  { rejectValue: string }
>('contracts/deleteContract', async (selectedContracts: string[], thunkAPI) => {
  try {
    const { data } = await authhost.post<Contracts[]>(
      ApiEndPoints.Contracts.deleteContract,
      {
        selectedContracts,
      },
    )
    return {
      data,
      ...handleApiSuccess('Контракты удалены'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось удалить контракты: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeContract = createAsyncThunk<
  WithMessage<Contracts[]>,
  ChangeContract,
  { rejectValue: string }
>('contracts/changeContract', async (arg: ChangeContract, thunkAPI) => {
  try {
    const { data } = await authhost.post<Contracts[]>(
      ApiEndPoints.Contracts.changeContract,
      arg,
    )
    return {
      data,
      ...handleApiSuccess('Контракт изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить контракт: ',
      thunkAPI.rejectWithValue,
    )
  }
})
