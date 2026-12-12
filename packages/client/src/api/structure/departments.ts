import { createAsyncThunk } from '@reduxjs/toolkit'
import { authhost, ApiEndPoints } from 'api/config'
import {
  ChangeNameDepartment,
  Department,
  NewDepartment,
} from 'store/slices/structure/interfaces'
import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const getDepartments = createAsyncThunk(
  'structure/getRolesGroup',
  async (_, thunkAPI) => {
    try {
      const { data } = await authhost.get<Department[]>(
        ApiEndPoints.Structure.getDepartments,
      )
      return data
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось получить данные по департаментам: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const newDepartment = createAsyncThunk(
  'structure/newDepartment',
  async (
    { department, departmentName, division, id_division }: NewDepartment,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Structure.newDepartment,
        { department, departmentName, division, id_division },
      )
      return {
        data,
        message: { text: 'Новый отдел добавлен!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось создать новый отдел: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const deleteDepartment = createAsyncThunk(
  'structure/deleteDepartment',
  async (selectedDepartments: string[], thunkAPI) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Structure.updateDepartment,
        { selectedDepartments },
      )
      return {
        data,
        message: { text: 'Отделы перемещены в архив', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось удалить отдел: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)

export const changeNameDepartment = createAsyncThunk(
  'structure/changeNameDepartment',
  async (
    { id, department, departmentName }: ChangeNameDepartment,
    thunkAPI,
  ) => {
    try {
      const { data } = await authhost.post(
        ApiEndPoints.Structure.changeNameDepartment,
        {
          id,
          department,
          departmentName,
        },
      )
      return {
        data,
        message: { text: 'Название отдела изменено!', type: 'success' },
      }
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        return thunkAPI.rejectWithValue(
          `Не удалось изменить название отдела: \n${
            error.response?.data.message ?? error.response?.data
          }`,
        )
      } else {
        console.error(error)
      }
    }
  },
)
