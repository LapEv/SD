import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  PayloadAction,
} from '@reduxjs/toolkit'
import { ClassifierState } from './interfaces'
import {
  getClassifierEquipments,
  getClassifierModels,
  getTypicalMalfunctions,
  newClassifierEquipment,
  newClassifierModel,
  newTypicalMalfunction,
  deleteClassifierEquipment,
  deleteClassifierModel,
  deleteTypicalMalfunction,
  changeClassifierEquipment,
  changeClassifierModel,
  changeTypicalMalfunction,
  getClassifierModelsById,
  getTypicalMalfunctionsById,
  changeModelsInTypicalMalfunction,
} from 'api/index.api'

const initialState: ClassifierState = {
  equipments: [],
  models: [],
  typicalMalfunctions: [],
  activeEquipment: '',
  activeModel: '',
  isLoadingClassifier: false,
  error: '',
}

const modelThunksAffectEquipments = [
  // new/delete/change модели сервер возвращает обновлённый список оборудования,
  // поэтому их fulfilled обновляет state.equipments
  newClassifierModel,
  deleteClassifierModel,
  changeClassifierModel,
  // new/delete типовой неисправности так же возвращают обновлённый список оборудования
  newTypicalMalfunction,
  deleteTypicalMalfunction,
  changeTypicalMalfunction,
] as const

const equipmentsListThunks = [
  getClassifierEquipments,
  newClassifierEquipment,
  deleteClassifierEquipment,
  changeClassifierEquipment,
  ...modelThunksAffectEquipments,
] as const

const modelsListThunks = [getClassifierModels, getClassifierModelsById] as const

const typicalMalfunctionsListThunks = [
  getTypicalMalfunctions,
  getTypicalMalfunctionsById,
  changeModelsInTypicalMalfunction,
] as const

const classifierThunks = [
  ...equipmentsListThunks,
  ...modelsListThunks,
  ...typicalMalfunctionsListThunks,
] as const

export const classifierSlice = createSlice({
  name: 'classifier',
  initialState,
  reducers: {
    setActiveEquipment(state, action: PayloadAction<string>) {
      state.activeEquipment = action.payload
    },
    setActiveModel(state, action: PayloadAction<string>) {
      state.activeModel = action.payload
    },
    resetTypicalMalfunction(state) {
      state.typicalMalfunctions = []
    },
    resetModels(state) {
      state.models = []
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(
        isFulfilled(...equipmentsListThunks),
        (state, { payload }) => {
          state.equipments = payload.data
        },
      )
      .addMatcher(isFulfilled(...modelsListThunks), (state, { payload }) => {
        state.models = payload.data
      })
      .addMatcher(
        isFulfilled(...typicalMalfunctionsListThunks),
        (state, { payload }) => {
          state.typicalMalfunctions = payload.data
        },
      )
      .addMatcher(isFulfilled(...classifierThunks), state => {
        state.isLoadingClassifier = false
        state.error = ''
      })
      .addMatcher(isPending(...classifierThunks), state => {
        state.isLoadingClassifier = true
      })
      .addMatcher(isRejected(...classifierThunks), (state, { payload }) => {
        state.isLoadingClassifier = false
        state.error = payload ?? ''
      })
  },
})

export const classifierReducer = classifierSlice.reducer
export const {
  setActiveEquipment,
  setActiveModel,
  resetTypicalMalfunction,
  resetModels,
} = classifierSlice.actions
