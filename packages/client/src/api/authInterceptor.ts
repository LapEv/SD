import { clearUser } from 'store/slices/auth'
import { setViewFilePanel } from 'store/slices/files'
import { setModal } from 'store/slices/tableINC'
import { authhost } from 'api/config'
import { dispatchFromApi } from 'store/storeRef'

export const registerAuthInterceptor = () => {
  authhost.interceptors.response.use(
    res => res,
    error => {
      if (error.response) {
        const { status, statusText } = error.response
        if (
          (status === 401 && statusText === 'Unauthorized') ||
          (status === 403 && statusText === 'Forbidden')
        ) {
          localStorage.removeItem('token')
          dispatchFromApi(clearUser())
          dispatchFromApi(setViewFilePanel(false))
          dispatchFromApi(
            setModal({ active: false, image: '', id: '', incident: '' }),
          )
        }
      }
      return Promise.reject(error)
    },
  )
}
