import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { handleApiError, handleApiSuccess, SuccessPayload } from 'api/handleApi'
import { WithMessage } from 'api/interfaces'
import {
  AnswerGetEngineerINC,
  ChangeINCEngineerAddFiles,
  ChangeStatusDone,
  GetEngineerData,
  GetEngineerINCbyID,
} from 'store/slices/engineer/interface'
import { AnswerGetINC, INC } from 'store/slices/incidents/interfaces'

export const getINCsByFieldEngineer = createAsyncThunk<
  AnswerGetEngineerINC,
  GetEngineerData,
  { rejectValue: string }
>(
  'engineer/getINCsByFieldEngineer',
  async ({ id, endDate }: GetEngineerData, thunkAPI) => {
    try {
      const { data } = await authhost.get<AnswerGetEngineerINC>(
        ApiEndPoints.Engineer.getINCsByFieldEngineer,
        { params: { id, endDate } },
      )
      return data
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось получить данные по инцидентам: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const getINCbyID = createAsyncThunk<
  INC,
  GetEngineerINCbyID,
  { rejectValue: string }
>('engineer/getINCbyID', async ({ id }: GetEngineerINCbyID, thunkAPI) => {
  try {
    const { data } = await authhost.get<INC>(ApiEndPoints.Engineer.getINCbyID, {
      params: { id },
    })
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по выбранному инциденту: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeINCAddEngineerFiles = createAsyncThunk<
  WithMessage<AnswerGetINC>,
  ChangeINCEngineerAddFiles,
  { rejectValue: string }
>(
  'engineer/changeINCAddEngineerFiles',
  async (dataINC: ChangeINCEngineerAddFiles, thunkAPI) => {
    try {
      const { data } = await authhost.post<AnswerGetINC>(
        ApiEndPoints.Engineer.changeINCAddEngineerFiles,
        dataINC,
      )
      return {
        data,
        ...handleApiSuccess('Акты добавлены'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось добавить акты: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeStatusDoneSVR = createAsyncThunk<
  SuccessPayload,
  ChangeStatusDone,
  { rejectValue: string }
>('engineer/changeStatusDoneSVR', async (_data: ChangeStatusDone, thunkAPI) => {
  try {
    await authhost.post(ApiEndPoints.Engineer.changeStatusDone, _data)
    return {
      message: {
        text: `${_data.incident}: Назначен статус "Выполнено"`,
        type: 'success',
      },
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить статус: ',
      thunkAPI.rejectWithValue,
    )
  }
})
