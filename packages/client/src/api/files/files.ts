import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints, authFileHost } from 'api/config'
import {
  FilesData,
  IGetViewFile,
  UploadFiles,
} from 'store/slices/files/interfaces'
import { WithMessage } from 'api/interfaces'
import { handleApiError, handleApiSuccess } from 'api/handleApi'

export const getFilesData = createAsyncThunk<
  FilesData[],
  void,
  { rejectValue: string }
>('files/getFilesData', async (_, thunkAPI) => {
  try {
    const { data } = await authhost.get<FilesData[]>(
      ApiEndPoints.Files.getFilesData,
    )
    return data
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по файлам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getFile = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getFile', async (pathfile: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getFile,
      {
        pathfile,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по файлам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getViewFile = createAsyncThunk<
  { data: string; id: string },
  IGetViewFile,
  { rejectValue: string }
>('files/getViewFile', async ({ pathfile, id }: IGetViewFile, thunkAPI) => {
  try {
    const res = await authhost.post<File>(
      ApiEndPoints.Files.getViewFile,
      {
        pathfile,
      },
      {
        responseType: 'blob',
      },
    )
    const fileType = res.headers['content-type']
    const blob = new Blob([res.data], {
      type: fileType as string,
    })
    return {
      data: JSON.stringify({
        data: URL.createObjectURL(blob),
        info: fileType,
      }),
      id,
    }
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по файлам: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getAvatar = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getAvatar', async (pathfile: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getAvatar,
      {
        pathfile,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по аватару: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getClientAvatar = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getClientAvatar', async (pathfile: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getClientAvatar,
      {
        pathfile,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по аватару: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getAvatarByClientId = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getAvatarByClientId', async (id: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getAvatarByClientId,
      {
        id,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по аватару: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getAvatarListUser = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getAvatarListUser', async (id_avatarFiles: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getAvatarListUser,
      {
        id_avatarFiles,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по аватару: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const getAvatarListClient = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('files/getAvatarListClient', async (id_avatarFiles: string, thunkAPI) => {
  try {
    const { data } = await authhost.post<File>(
      ApiEndPoints.Files.getAvatarListClient,
      {
        id_avatarFiles,
      },
      {
        responseType: 'blob',
      },
    )
    return JSON.stringify({
      data: URL.createObjectURL(new Blob([data])),
      info: data,
    })
  } catch (error) {
    return handleApiError(
      error,
      'Не удалось получить данные по аватару клиента: ',
      thunkAPI.rejectWithValue,
    )
  }
})

export const uploadFiles = createAsyncThunk<
  WithMessage<FilesData[]>,
  UploadFiles,
  { rejectValue: string }
>(
  'files/uploadFiles',
  async ({ files, incident, id_incFiles }: UploadFiles, thunkAPI) => {
    try {
      const formData = new FormData()
      Array.from(files).forEach(file => {
        formData.append('files', file, file.name)
        formData.append('filesName', file.name)
      })
      formData.append('incident', incident as string)
      formData.append('id_incFiles', id_incFiles)
      const { data } = await authFileHost.post<FilesData[]>(
        ApiEndPoints.Files.uploadFiles,
        formData,
      )
      return {
        data,
        ...handleApiSuccess('Файлы загружены'),
      }
    } catch (error) {
      return handleApiError(
        error,
        'Не удалось загрузить файлы: ',
        thunkAPI.rejectWithValue,
      )
    }
  },
)
