import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import { ChangeNameRole, NewRole, Roles } from 'store/slices/roles/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getRoles = createAsyncThunk(
  'user/getRoles',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<Roles[]>(ApiEndPoints.Roles.getRoles)
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по ролям: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newRole = createAsyncThunk(
  'role/newRole',
  async (role: NewRole, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.Roles.newRole, role)
      return {
        data,
        message: { text: 'Новая роль добавлена', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новую роль: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteRoles = createAsyncThunk(
  'role/deleteRoles',
  async (selectedRoles: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.Roles.deleteRoles, {
        selectedRoles,
      })
      return {
        data,
        message: { text: 'Роли перемещены в архив!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось переместить роли в архив: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeNameRole = createAsyncThunk(
  'role/changeNameRole',
  async ({ id, role, nameRole }: ChangeNameRole, thunkAPI) => {
    try {
      const { data } = await authhost.post(ApiEndPoints.Roles.changeNameRole, {
        id,
        role,
        nameRole,
      })
      return {
        data,
        message: { text: 'Название роли изменено!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить название роли: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
