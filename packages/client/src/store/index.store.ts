import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from './slices'

export type RootState = ReturnType<typeof rootReducer>

export const createStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: preloadedState as RootState,
  })

export type Store = ReturnType<typeof createStore>
export type AppDispatch = ReturnType<typeof createStore>['dispatch']
