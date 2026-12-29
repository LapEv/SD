import { AppOptions } from 'store/slices/auth/interfaces'

export interface AppState {
  dataWidth: number
  appOptions: AppOptions
  timeZone: number
  UTCDateTS: number
  device: 'mobile' | 'desktop'
  btnDisabled: true
}
