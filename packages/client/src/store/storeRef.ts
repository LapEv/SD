type DispatchFn = (action: { type: string; payload?: unknown }) => void

let dispatchRef: DispatchFn | null = null

export const setStoreDispatch = (dispatch: DispatchFn) => {
  dispatchRef = dispatch
}

export const dispatchFromApi = (action: {
  type: string
  payload?: unknown
}) => {
  dispatchRef?.(action)
}
