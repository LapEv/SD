import { addressesReducer } from './addresses'
import { authReducer } from './auth'
import { classifierReducer } from './classifier'
import { messageReducer } from './message'
import { rolesReducer } from './roles'
import { structureReducer } from './structure'
import { slaReducer } from './sla'
import { clientsReducer } from './clients'
import { contractsReducer } from './contracts'
import { objectsReducer } from './objects'
import { incidentsReducer } from './incidents'
import { tableINCReducer } from './tableINC'
import { filesReducer } from './files'
import { appReducer } from './app'
import { systemReducer } from './system'
import { engineerReducer } from './engineer'

import { combineReducers, type Reducer } from 'redux'

const combined = combineReducers({
  auth: authReducer,
  roles: rolesReducer,
  structure: structureReducer,
  message: messageReducer,
  addresses: addressesReducer,
  classifier: classifierReducer,
  sla: slaReducer,
  clients: clientsReducer,
  contracts: contractsReducer,
  objects: objectsReducer,
  incidents: incidentsReducer,
  tableINC: tableINCReducer,
  files: filesReducer,
  app: appReducer,
  system: systemReducer,
  engineer: engineerReducer,
})
export type RootState = ReturnType<typeof combined>
export const rootReducer: Reducer<RootState> = combined
