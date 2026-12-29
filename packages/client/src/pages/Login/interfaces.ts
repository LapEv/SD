import { Login } from 'store/slices/auth/interfaces'

export interface LoginValues extends Login {
  list: {
    label: string
    value: string
    validation: object
    type: string
  }[]
}
