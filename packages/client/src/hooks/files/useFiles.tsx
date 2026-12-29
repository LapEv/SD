import { useSelector } from 'react-redux'
import { RootState } from 'store/index.store'
import { useAppDispatch } from 'store/hooks'
import { FilesState } from 'store/slices/files/interfaces'
import { FilesActions } from './filesActions'
import {
  getFilesData,
  uploadFiles,
  getFile,
  getAvatar,
  getAvatarListUser,
  getAvatarListClient,
  getViewFile,
  getClientAvatar,
  getAvatarByClientId,
} from 'api/index.api'
import {
  resetUploadFiles,
  setViewFiles,
  setViewFilePanel,
  setAddAct,
  checkViewFiles,
} from 'store/slices/files'
import { useMemo } from 'react'

export function useFiles(): [FilesState, FilesActions] {
  const files = useSelector((state: RootState) => state.files)
  const dispatch = useAppDispatch()

  const actions = useMemo<FilesActions>(
    () => ({
      getFilesData() {
        dispatch(getFilesData())
      },
      getFile(pathfile) {
        dispatch(getFile(pathfile))
      },
      getViewFile(data) {
        dispatch(getViewFile(data))
      },
      getAvatar(pathfile) {
        dispatch(getAvatar(pathfile))
      },
      getClientAvatar(pathfile) {
        dispatch(getClientAvatar(pathfile))
      },
      getAvatarByClientId(id) {
        dispatch(getAvatarByClientId(id))
      },
      getAvatarListUser(id_avatarFiles) {
        dispatch(getAvatarListUser(id_avatarFiles))
      },
      getAvatarListClient(id_avatarFiles) {
        dispatch(getAvatarListClient(id_avatarFiles))
      },
      uploadFiles(data) {
        dispatch(uploadFiles(data))
      },
      resetUploadFiles() {
        dispatch(resetUploadFiles())
      },
      setViewFiles(data) {
        dispatch(setViewFiles(data))
      },
      setViewFilePanel(data) {
        dispatch(setViewFilePanel(data))
      },
      setAddAct(data) {
        dispatch(setAddAct(data))
      },
      checkViewFiles(data) {
        dispatch(checkViewFiles(data))
      },
    }),
    [dispatch],
  )
  return [files, actions]
}
