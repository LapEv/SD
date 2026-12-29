import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import {
  INC,
  INCState,
  ChangeExecutor,
  ChangeResponsible,
  ChangeStatus,
} from './interfaces'
import {
  getINC,
  getIncidentStatuses,
  newINC,
  newIncidentStatuses,
  deleteIncidentStatuses,
  changeIncidentStatuses,
  getTypesOfWork,
  newTypeOfWork,
  deleteTypesOfWork,
  changeTypesOfWork,
  getTypesCompletedWork,
  newTypeCompletedWork,
  deleteTypesCompletedWork,
  changeTypesCompletedWork,
  getINCs,
  getINCsByDate,
  changeStateIncidentStatuses,
  changeExecutorSVR,
  changeResponsibleSVR,
  changeINC,
  changeStatusSVR,
  changeINCAddFiles,
} from 'api/index.api'

const initialState: INCState = {
  incidents: [],
  incStatuses: [],
  typesOfWork: [],
  typesCompletedWork: [],
  isLoadingINC: false,
  oldINCById: {},
  error: '',
}

export const createINCData = (data: INC[]) => {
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

const incStatusesListThunk = [
  getIncidentStatuses,
  newIncidentStatuses,
  deleteIncidentStatuses,
  changeStateIncidentStatuses,
  changeIncidentStatuses,
] as const

const typeOfWorkListThunk = [
  getTypesOfWork,
  newTypeOfWork,
  deleteTypesOfWork,
  changeTypesOfWork,
] as const

const typeCompletedWorkListThunk = [
  getTypesCompletedWork,
  newTypeCompletedWork,
  deleteTypesCompletedWork,
  changeTypesCompletedWork,
] as const

const incThunks = [
  ...incStatusesListThunk,
  ...typeOfWorkListThunk,
  ...typeCompletedWorkListThunk,
  getINC,
  getINCs,
  getINCsByDate,
  newINC,
  changeINC,
  changeINCAddFiles,
] as const

export const incidentsSlice = createSlice({
  name: 'incidents',
  initialState,
  reducers: {
    setLoadingINC(state, { payload }: PayloadAction<boolean>) {
      state.isLoadingINC = payload
    },
    changeExecutor(state, { payload }: PayloadAction<ChangeExecutor>) {
      const { id, id_incExecutor, executor, userID, userShortName, incident } =
        payload

      const index = state.incidents.findIndex(inc => inc.id === id)
      if (index === -1) return

      const current = state.incidents[index]
      if (!state.oldINCById[id as string]) {
        state.oldINCById[id as string] = current
      }

      state.incidents[index] = {
        ...current,
        id_incExecutor,
        executor,
        UserExecutor: {
          ...current.UserExecutor,
          shortName: executor,
          id: id_incExecutor,
        },
        logs: [
          ...(current.logs ?? []),
          {
            User: { id: userID, shortName: userShortName },
            id: `log_${id}_${current.logs?.length ?? 0}`,
            time: new Date().toISOString(),
            log: `Для инцидента под номером ${incident} изменён исполнитель ${executor}`,
          },
        ],
      } as INC
    },
    changeResponsible(state, { payload }: PayloadAction<ChangeResponsible>) {
      const {
        id,
        id_incResponsible,
        responsible,
        userID,
        userShortName,
        incident,
      } = payload
      const index = state.incidents.findIndex(inc => inc.id === id)
      if (index === -1) return

      const current = state.incidents[index]
      if (!state.oldINCById[id as string]) {
        state.oldINCById[id as string] = current
      }
      state.incidents[index] = {
        ...current,
        id_incResponsible,
        responsible,
        UserResponsible: {
          ...current.UserResponsible,
          shortName: responsible,
          id: id_incResponsible,
        },
        logs: [
          ...(current.logs ?? []),
          {
            User: { id: userID, shortName: userShortName },
            id: `log_${id}_${current.logs?.length ?? 0}`,
            time: new Date().toISOString(),
            log: `Для инцидента под номером ${incident} изменён ответственный ${responsible}`,
          },
        ],
      } as INC
    },
    changeStatus(state, { payload }: PayloadAction<ChangeStatus>) {
      const { id, log, ...data } = payload
      const index = state.incidents.findIndex(inc => inc.id === id)
      if (index === -1) return

      if (!state.oldINCById[id]) {
        state.oldINCById[id] = state.incidents[index]
      }
      const currentDate = new Date()
      const slaTime = data.timeSLA ? new Date(data.timeSLA).getTime() : NaN
      const now = currentDate.getTime()
      const current = state.incidents[index]
      state.incidents[index] = {
        ...current,
        ...data,
        overdue: Number.isNaN(slaTime) ? false : now > slaTime,
        logs: [
          ...(current.logs ?? []),
          {
            User: log.User,
            id: `log_${log.log.id_incLog}_${current.logs?.length ?? ''}`,
            time: log.log.time,
            log: log.log.log,
          },
        ],
      }
    },
    newINCSocket(state, { payload }: PayloadAction<INC>) {
      const newINCSocket = createINCData([payload])
      state.incidents = [...state.incidents, ...newINCSocket]
    },
    changeINCSocket(state, { payload }: PayloadAction<INC>) {
      const changedINC = createINCData([payload])
      state.incidents = state.incidents.map(item =>
        item.id === changedINC[0].id ? changedINC[0] : item,
      )
    },
  },
  extraReducers: builder => {
    builder.addCase(changeINCAddFiles.fulfilled, (state, { payload }) => {
      const { incs } = payload.data
      const _incs = createINCData(incs)
      state.incidents = _incs
    })
    builder.addCase(newINC.fulfilled, (state, { payload }) => {
      const { incs } = payload.data
      state.incidents = createINCData(incs)
    })
    builder.addCase(changeINC.fulfilled, (state, { payload }) => {
      const { incs } = payload.data
      const _incs = createINCData(incs)
      state.incidents = _incs
    })
    builder
      .addMatcher(
        isFulfilled(getINC, getINCs, getINCsByDate),
        (state, { payload }) => {
          const _incs = createINCData(payload.incs)
          state.incidents = _incs
        },
      )
      .addMatcher(
        isFulfilled(changeExecutorSVR, changeResponsibleSVR, changeStatusSVR),
        (state, action) => {
          const id = (action.meta.arg as { id: string }).id
          if (state.oldINCById[id]) delete state.oldINCById[id]
        },
      )
      .addMatcher(
        isFulfilled(...incStatusesListThunk),
        (state, { payload }) => {
          state.incStatuses = payload.data
        },
      )
      .addMatcher(isFulfilled(...typeOfWorkListThunk), (state, { payload }) => {
        state.typesOfWork = payload.data
      })
      .addMatcher(
        isFulfilled(...typeCompletedWorkListThunk),
        (state, { payload }) => {
          state.typesCompletedWork = payload.data
        },
      )
      .addMatcher(isFulfilled(...incThunks), state => {
        state.isLoadingINC = false
        state.error = ''
      })
      .addMatcher(isPending(...incThunks), state => {
        state.isLoadingINC = true
      })
      .addMatcher(
        isRejected(changeExecutorSVR, changeResponsibleSVR, changeStatusSVR),
        (state, { meta }) => {
          const { id } = meta.arg
          if (!id) return
          const snapshot = state.oldINCById[id]
          if (snapshot) {
            state.incidents = state.incidents.map(item =>
              item.id === id ? snapshot : item,
            )
            delete state.oldINCById[id]
          }
        },
      )
      .addMatcher(isRejected(...incThunks), (state, { payload }) => {
        state.isLoadingINC = false
        state.error = payload ?? ''
      })
  },
})

export const incidentsReducer = incidentsSlice.reducer
export const {
  setLoadingINC,
  changeExecutor,
  changeResponsible,
  changeStatus,
  newINCSocket,
  changeINCSocket,
} = incidentsSlice.actions
