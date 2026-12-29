import { renderToString } from 'react-dom/server'
import { Provider } from 'react-redux'
import ThemeWrapper from './src/themes/ThemeWrapper'
import { StaticRouter } from 'react-router' // в v7 серверные API переехали из react-router-dom
import { CacheProvider } from '@emotion/react'
import type { EmotionCache } from '@emotion/cache'
import { createStore, type Store } from './src/store/index.store'

export function render(url: string, cache: EmotionCache, store: Store) {
  return renderToString(
    <Provider store={store}>
      <StaticRouter location={url}>
        <CacheProvider value={cache}>
          <ThemeWrapper />
        </CacheProvider>
      </StaticRouter>
    </Provider>,
  )
}

export { createStore }
