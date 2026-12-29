import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import {
  AddActsModal,
  FilesState,
  ICheckViewFiles,
  IViewFiles,
} from './interfaces'
import { getFile, getFilesData, getViewFile, uploadFiles } from 'api/index.api'

const initialState: FilesState = {
  filesData: [],
  files: '',
  uploadedFiles: [],
  isLoadingFiles: false,
  viewFilePanel: false,
  viewFiles: {
    idINC: '',
    files: [],
  },
  addAct: { status: false, incident: '', id_incFiles: '', files: [] },
}

const filesThunks = [getFile, getFilesData, getViewFile, uploadFiles] as const

export const filesSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    resetUploadFiles(state) {
      state.uploadedFiles = []
    },
    setViewFiles(state, { payload }: PayloadAction<IViewFiles>) {
      state.viewFiles = payload
    },
    setViewFilePanel(state, { payload }: PayloadAction<boolean>) {
      state.viewFilePanel = payload
    },
    setAddAct(state, { payload }: PayloadAction<AddActsModal>) {
      state.addAct = payload
    },
    checkViewFiles(state, { payload }: PayloadAction<ICheckViewFiles>) {
      const { id, files } = payload
      const _files = files?.map(item =>
        item.id ? item : { ...item, id: item.path },
      )
      if (state.viewFiles.idINC === id) {
        state.viewFiles = { idINC: id, files: _files }
      }
    },
  },
  extraReducers: builder => {
    builder.addCase(getFilesData.fulfilled, (state, { payload }) => {
      state.filesData = payload
    })
    builder.addCase(getFile.fulfilled, (state, { payload }) => {
      state.files = payload
    })
    builder.addCase(getViewFile.fulfilled, (state, { payload }) => {
      const _newViewFiles = state.viewFiles.files?.map(item =>
        item.id === payload.id ? { ...item, src: payload?.data } : item,
      )
      state.viewFiles.files = _newViewFiles
    })
    builder.addCase(uploadFiles.fulfilled, (state, { payload }) => {
      state.uploadedFiles = payload.data
    })
    builder
      .addMatcher(isFulfilled(...filesThunks), state => {
        state.isLoadingFiles = false
        state.error = ''
      })
      .addMatcher(isPending(...filesThunks), state => {
        state.isLoadingFiles = true
      })
      .addMatcher(isRejected(...filesThunks), (state, { payload }) => {
        state.isLoadingFiles = false
        state.error = (payload as string) ?? ''
      })
  },
})

export const filesReducer = filesSlice.reducer
export const {
  resetUploadFiles,
  setViewFiles,
  setViewFilePanel,
  setAddAct,
  checkViewFiles,
} = filesSlice.actions
