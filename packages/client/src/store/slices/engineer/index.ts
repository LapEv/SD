import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import {
  changeINCAddEngineerFiles,
  getINCsByFieldEngineer,
  getINCbyID,
  changeStatusDoneSVR,
} from 'api/index.api'
import { INCEngineerState, ISortEngineerStatus } from './interface'
import { INC } from '../incidents/interfaces'
import { SETTINGS_DEFAULT, SETTINGS_STORAGE_KEY } from 'pages/EngineerRoom/data'

const initialState: INCEngineerState = {
  incs: [],
  isLoadingEngineerINC: false,
  filterEngineerStatus: SETTINGS_DEFAULT.filterEngineerStatus,
  sortEngineerStatus: SETTINGS_DEFAULT.sortEngineerStatus,
  timeInterval: SETTINGS_DEFAULT.timeInterval,
  toCloud: false,
  oldINCById: {},
  error: '',
}

const engineerThunks = [
  changeINCAddEngineerFiles,
  getINCsByFieldEngineer,
  getINCbyID,
] as const

const upsert = (incs: INC[], inc: INC) =>
  incs.some(i => i.id === inc.id)
    ? incs.map(i => (i.id === inc.id ? inc : i))
    : [...incs, inc]

const setLocalStorage = (state: INCEngineerState) => {
  const {
    incs: _incs,
    isLoadingEngineerINC: _isLoadingEngineerINC,
    toCloud: _toCloud,
    oldINCById: _oldINCById,
    error: _error,
    ...newState
  } = state
  return newState
}

const createINCData = (data: INC[]) => {
  return data.map(item => {
    return {
      ...item,
      client: item.Client?.client ?? '',
      legalName: item.Client?.legalName ?? '',
      contract: item.Contract?.contract ?? '',
      object: item.Object?.object ?? '',
      address: item.Object?.Address?.address ?? '',
      coordinates: item.Object?.Address?.coordinates ?? '',
      region: item.Object?.Region?.region ?? '',
      sla: item.SLA?.sla ?? '',
      typeOfWork: item.TypesOfWork?.typeOfWork ?? '',
      typeCompletedWork: item.TypesCompletedWork?.typeCompletedWork ?? '',
      userAccepted: item.User?.shortName ?? '',
      userDone: item.UserDone?.shortName ?? '',
      userClosingCheck: item.UserClosingCheck?.shortName ?? '',
      userClosing: item.UserClosing?.shortName ?? '',
      equipment: item.ClassifierEquipment?.equipment ?? '',
      model: item.ClassifierModel?.model ?? '',
      typicalMalfunction: item.TypicalMalfunction?.typicalMalfunction ?? '',
      logs: item.IncidentLogs,
      files: item.Files,
      act: item.Files?.map(item => item.name) ?? [],
    }
  })
}

export const createINC = (item: INC) => createINCData([item])[0]

export const engineerSlice = createSlice({
  name: 'engineer',
  initialState,
  reducers: {
    changeFilterStatus(state, { payload }: PayloadAction<string[]>) {
      state.filterEngineerStatus = payload
      const stateForLocalStorage = setLocalStorage(state)
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
          ...stateForLocalStorage,
          filterEngineerStatus: payload,
        }),
      )
      state.toCloud = true
    },
    changeSortStatus(state, { payload }: PayloadAction<ISortEngineerStatus>) {
      state.sortEngineerStatus = payload
      const stateForLocalStorage = setLocalStorage(state)
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
          ...stateForLocalStorage,
          sortEngineerStatus: payload,
        }),
      )
      state.toCloud = true
    },
    setFilterStatus(state, { payload }: PayloadAction<string[]>) {
      state.filterEngineerStatus = payload
    },
    setTimeInterval(state, { payload }: PayloadAction<number>) {
      state.timeInterval = payload
      const stateForLocalStorage = setLocalStorage(state)
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
          ...stateForLocalStorage,
          timeInterval: payload,
        }),
      )
      state.toCloud = true
    },
    setToCloud(state, { payload }: PayloadAction<boolean>) {
      state.toCloud = payload
    },
    changeStatusDone(state, { payload }) {
      const { id, log, ...data } = payload
      const index = state.incs.findIndex(inc => inc.id === id)
      if (index === -1) return

      const current = state.incs[index]
      if (!state.oldINCById[id]) {
        state.oldINCById[id] = current
      }
      state.incs[index] = {
        ...current,
        ...data,
        logs: [
          ...(current.logs ?? []),
          {
            User: log.User,
            id: `log_${log.log.id_incLog}_${current.logs?.length ?? 0}`,
            time: log.log.time,
            log: log.log.log,
          },
        ],
      }
    },
    changeStatus(state, { payload }) {
      const { id, ...data } = payload
      state.incs = state.incs.map(item =>
        item.id !== id
          ? item
          : {
              ...item,
              ...createINC(data),
            },
      )
    },
    setExecutor(state, { payload }) {
      const inc = createINC(payload)
      state.incs = upsert(state.incs, inc)
    },
    clearINC(state, { payload }: PayloadAction<string>) {
      state.incs = state.incs.filter(({ id }) => id !== payload)
    },
  },
  extraReducers: builder => {
    builder.addCase(getINCsByFieldEngineer.fulfilled, (state, { payload }) => {
      state.isLoadingEngineerINC = false
      state.error = ''
      const { incs } = payload
      const _incs = createINCData(incs)
      state.incs = _incs
    })
    builder.addCase(getINCbyID.fulfilled, (state, { payload }) => {
      state.isLoadingEngineerINC = false
      state.error = ''
      const inc = createINC(payload)
      state.incs = upsert(state.incs, inc)
    })
    builder.addCase(
      changeINCAddEngineerFiles.fulfilled,
      (state, { payload }) => {
        state.isLoadingEngineerINC = false
        state.error = ''
        const { incs } = payload.data
        const _incs = createINCData(incs)
        state.incs = _incs
      },
    )
    builder.addCase(changeStatusDoneSVR.rejected, (state, { meta }) => {
      const id = meta.arg.id
      const snapshot = state.oldINCById[id]
      if (snapshot) {
        state.incs = state.incs.map(item =>
          item.id === meta.arg.id ? snapshot : item,
        )
        delete state.oldINCById[id]
      }
    })
    builder
      .addMatcher(isFulfilled(changeStatusDoneSVR), (state, { meta }) => {
        const id = meta.arg.id
        if (state.oldINCById[id]) delete state.oldINCById[id]
      })
      .addMatcher(isPending(...engineerThunks), state => {
        state.isLoadingEngineerINC = true
      })
      .addMatcher(isRejected(...engineerThunks), (state, { payload }) => {
        state.isLoadingEngineerINC = false
        state.error = payload ?? ''
      })
  },
})

export const engineerReducer = engineerSlice.reducer
export const {
  changeFilterStatus,
  setTimeInterval,
  setToCloud,
  setFilterStatus,
  changeSortStatus,
  changeStatusDone,
  changeStatus,
  setExecutor,
  clearINC,
} = engineerSlice.actions
