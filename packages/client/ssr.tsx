import { renderToString } from 'react-dom/server'
import { Provider } from 'react-redux'
import { store } from './src/store/index.store'
import ThemeWrapper from './src/themes/ThemeWrapper'
import { StaticRouter } from 'react-router-dom'
import { CacheProvider } from '@emotion/react'
import { EmotionCache } from '@emotion/cache'

export function render(url: string, cache: EmotionCache) {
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

export { store }
