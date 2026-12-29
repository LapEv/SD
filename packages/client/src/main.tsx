import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { createStore } from 'store/index.store'
import ThemeWrapper from 'themes/ThemeWrapper'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'
import { setStoreDispatch } from 'store/storeRef'
import { registerAuthInterceptor } from 'api/authInterceptor'

const cache = createCache({ key: 'customsd' })

const preloaded = (
  window as unknown as {
    __PRELOADED_STATE__?: Parameters<typeof createStore>[0]
  }
).__PRELOADED_STATE__
delete (window as unknown as { __PRELOADED_STATE__?: unknown })
  .__PRELOADED_STATE__

const store = createStore(preloaded)
setStoreDispatch(store.dispatch)
registerAuthInterceptor()

export const App = () => (
  <React.StrictMode>
    <CacheProvider value={cache}>
      <Provider store={store}>
        <BrowserRouter>
          <ThemeWrapper />
        </BrowserRouter>
      </Provider>
    </CacheProvider>
  </React.StrictMode>
)

ReactDOM.hydrateRoot(document.getElementById('root') as HTMLElement, <App />)
