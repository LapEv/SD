import axios from 'axios'
import { ValidationError } from 'api/interfaces'

export const handleApiError = <R>(
  error: unknown,
  message: string,
  rejectWithValue: (value: string) => R,
): R => {
  if (axios.isAxiosError<ValidationError>(error)) {
    return rejectWithValue(
      `${message}\n${error.response?.data?.message ?? error.response?.data}`,
    )
  }
  console.error(error)
  return rejectWithValue(`${message}\nНеизвестная ошибка`)
}

export const handleApiSuccess = (
  text: string,
  type: 'success' | 'info' = 'success',
) => ({
  message: { text, type },
})

export type SuccessPayload = ReturnType<typeof handleApiSuccess>
