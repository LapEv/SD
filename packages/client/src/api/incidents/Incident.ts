import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  AddINC,
  AnswerGetINC,
  GetINCsByParams,
  ChangeResponsible,
  ChangeExecutor,
  ChangeStatus,
  ChangeINC,
  ChangeINCAddFiles,
} from 'store/slices/incidents/interfaces'
import { handleApiError, handleApiSuccess, SuccessPayload } from 'api/handleApi'
import { WithMessage } from 'api/interfaces'

export const getINC = createAsyncThunk<
  AnswerGetINC,
  void,
  { rejectValue: string }
>('incidents/getINC', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<AnswerGetINC>(ApiEndPoints.INC.getINC)
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по инцидентам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getINCs = createAsyncThunk<
  AnswerGetINC,
  GetINCsByParams,
  { rejectValue: string }
>('incidents/getINCs', async (params: GetINCsByParams, thunkAPI) => {
  try {
    const { data } = await authhost.get<AnswerGetINC>(
      ApiEndPoints.INC.getINCs,
      { params },
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по инцидентам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getINCsByDate = createAsyncThunk<
  AnswerGetINC,
  Date,
  { rejectValue: string }
>('incidents/getINCsByDate', async (endDate: Date, thunkAPI) => {
  try {
    const { data } = await authhost.get<AnswerGetINC>(
      ApiEndPoints.INC.getINCsByDate,
      { params: { endDate } },
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по инцидентам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const newINC = createAsyncThunk<
  WithMessage<AnswerGetINC>,
  AddINC,
  { rejectValue: string }
>('incidents/newINC', async (inc: AddINC, thunkAPI) => {
  try {
    const { data } = await authhost.post<AnswerGetINC>(
      ApiEndPoints.INC.newINC,
      inc,
    )
    return {
      data,
      ...handleApiSuccess('Новый инцидент добавлен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось создать новый инцидент: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeExecutorSVR = createAsyncThunk<
  SuccessPayload,
  ChangeExecutor,
  { rejectValue: string }
>('incidents/changeExecutorSVR', async (_data: ChangeExecutor, thunkAPI) => {
  try {
    await authhost.post(ApiEndPoints.INC.changeExecutor, _data)
    return {
      message: {
        text: _data.id_incExecutor.length
          ? `${_data.incident}: Назначен исполнитель "${_data.executor}"`
          : `${_data.incident}: Удален исполнитель!`,
        type: _data.id_incExecutor.length ? 'success' : 'info',
      },
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось назначить исполнителя: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeResponsibleSVR = createAsyncThunk<
  SuccessPayload,
  ChangeResponsible,
  { rejectValue: string }
>(
  'incidents/changeResponsibleSVR',
  async (_data: ChangeResponsible, thunkAPI) => {
    try {
      await authhost.post(ApiEndPoints.INC.changeResponsible, _data)
      return {
        message: {
          text: _data.id_incResponsible.length
            ? `${_data.incident}: Назначен ответственный "${_data.responsible}"`
            : `${_data.incident}: Удален ответственный!`,
          type: _data.id_incResponsible.length ? 'success' : 'info',
        },
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось назначить ответственного: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)

export const changeStatusSVR = createAsyncThunk<
  SuccessPayload,
  ChangeStatus,
  { rejectValue: string }
>('incidents/changeStatusSVR', async (_data: ChangeStatus, thunkAPI) => {
  try {
    await authhost.post(ApiEndPoints.INC.changeStatus, _data)
    return {
      message: {
        text: `${_data.incident}: Назначен статус "${_data.status}"`,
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

export const changeINC = createAsyncThunk<
  WithMessage<AnswerGetINC>,
  ChangeINC,
  { rejectValue: string }
>('incidents/changeINC', async (dataINC: ChangeINC, thunkAPI) => {
  try {
    const { data } = await authhost.post<AnswerGetINC>(
      ApiEndPoints.INC.changeINC,
      dataINC,
    )
    return {
      data,
      ...handleApiSuccess('Инцидент изменен'),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось изменить инцидент: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const changeINCAddFiles = createAsyncThunk<
  WithMessage<AnswerGetINC>,
  ChangeINCAddFiles,
  { rejectValue: string }
>(
  'incidents/changeINCAddFiles',
  async (dataINC: ChangeINCAddFiles, thunkAPI) => {
    try {
      const { data } = await authhost.post<AnswerGetINC>(
        ApiEndPoints.INC.changeINCAddFiles,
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

export const checkForCloseINC = createAsyncThunk<
  WithMessage<AnswerGetINC>,
  void,
  { rejectValue: string }
>('incidents/checkForCloseINC', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<AnswerGetINC>(
      ApiEndPoints.INC.checkForCloseINC,
    )
    return {
      data,
      ...handleApiSuccess(
        'Автозакрытие инцидентов по истечению срока завершено',
      ),
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось закрыть инциденты по истечению срока!: ',
      thunkAPI.rejectWithValue,
    )
  }
})
