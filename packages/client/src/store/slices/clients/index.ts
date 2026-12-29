import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { Clients, ClientsState } from './interfaces'
import {
  getClientGroups,
  newClientGroup,
  deleteClientGroup,
  changeClientGroup,
  getClients,
  newClient,
  deleteClient,
  changeClient,
  changeClientAvatar,
  deleteClientAvatar,
  newContact,
  getAvatarByClientId,
  getAvatarListClient,
  getClientAvatar,
} from 'api/index.api'
import { passwordClientActive } from 'utils/validatorRules'

const initialState: ClientsState = {
  clients: [],
  newDataInputs: { legalName: '', client: '' },
  clientsGroup: [],
  checkError: [],
  activeClient: '',
  avatarClient: '',
  avatarListClient: '',
  isLoadingClients: false,
  error: '',
}

const clientGroupsListThunks = [
  getClientGroups,
  newClientGroup,
  deleteClientGroup,
  changeClientGroup,
] as const

const clientsListThunks = [
  getClients,
  newClient,
  deleteClient,
  changeClient,
  changeClientAvatar,
] as const

const clientAvatarListThunks = [getAvatarByClientId, getClientAvatar] as const

const clientThunks = [
  ...clientGroupsListThunks,
  ...clientsListThunks,
  ...clientAvatarListThunks,
  deleteClientAvatar,
  newContact,
  getAvatarListClient,
] as const

const prepareClients = (data: Clients[]) => {
  return data.map(item => {
    return {
      ...item,
      password: item.password ? passwordClientActive : '',
    }
  })
}

export const clientsSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {
    setActiveClient(state, { payload }: PayloadAction<string>) {
      state.activeClient = payload
      state.avatarClient = ''
    },
    setCheckError(state, { payload }) {
      const find = state.checkError.find(obj => obj.id === payload.id)
      const checkAllErrors = find
        ? state.checkError.map(obj =>
            obj.id === payload.id
              ? { ...obj, statusError: payload.statusError }
              : obj,
          )
        : [...state.checkError, payload]
      state.checkError = checkAllErrors
    },
    clearError(state) {
      state.checkError = []
    },
    setNewDataInputs(state, { payload }: PayloadAction<Clients>) {
      state.newDataInputs = payload
    },
    setClientAvatar(state, { payload }: PayloadAction<string>) {
      state.avatarClient = payload
    },
  },
  extraReducers: builder => {
    builder.addCase(newContact.fulfilled, (state, { payload }) => {
      const updated = payload.data[0]
      if (updated) {
        state.clients = prepareClients(
          state.clients.map(item => (updated.id === item.id ? updated : item)),
        )
      }
    })
    builder.addCase(getAvatarListClient.fulfilled, (state, { payload }) => {
      state.avatarListClient = payload
    })
    builder.addCase(deleteClientAvatar.fulfilled, (state, { payload }) => {
      state.clients = prepareClients(payload.data)
      state.avatarClient = ''
    })
    builder
      .addMatcher(
        isFulfilled(...clientGroupsListThunks),
        (state, { payload }) => {
          state.clientsGroup = payload.data
        },
      )
      .addMatcher(isFulfilled(...clientsListThunks), (state, { payload }) => {
        state.clients = prepareClients(payload.data)
      })
      .addMatcher(
        isFulfilled(...clientAvatarListThunks),
        (state, { payload }) => {
          state.avatarClient = payload
        },
      )
      .addMatcher(isFulfilled(...clientThunks), state => {
        state.isLoadingClients = false
        state.error = ''
      })
      .addMatcher(isPending(...clientThunks), state => {
        state.isLoadingClients = true
      })
      .addMatcher(isRejected(...clientThunks), (state, { payload }) => {
        state.isLoadingClients = false
        state.error = payload ?? ''
      })
  },
})

export const clientsReducer = clientsSlice.reducer
export const {
  setActiveClient,
  setCheckError,
  clearError,
  setNewDataInputs,
  setClientAvatar,
} = clientsSlice.actions
