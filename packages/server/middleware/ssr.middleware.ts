import type { NextFunction, Request, Response } from 'express'
import type { ViteDevServer } from 'vite'
import * as fs from 'fs'
import * as path from 'path'
import { distPath, isDev, srcPath, ssrClientPath } from 'data/app'
import createEmotionServer from '@emotion/server/create-instance'
import createCache, { type EmotionCache } from '@emotion/cache'
import type { Action, Store as ReduxStore } from 'redux'

export type ClientStore = ReduxStore<Record<string, unknown>, Action>

type RenderFn = (
  url: string,
  cache: EmotionCache,
  store: ClientStore,
) => Promise<string>
type CreateStoreFn = () => ClientStore

interface SsrModule {
  render: RenderFn
  createStore: CreateStoreFn
}

let ssrModule: SsrModule | null = null
let prodTemplate: string | null = null

async function loadSsrModule(vite: ViteDevServer | null): Promise<SsrModule> {
  if (!isDev && ssrModule) return ssrModule

  const loaded = isDev
    ? ((await vite!.ssrLoadModule(
        path.resolve(srcPath, 'ssr.tsx'),
      )) as SsrModule)
    : ((await import(ssrClientPath)) as SsrModule)

  if (!isDev) ssrModule = loaded
  return loaded
}

async function ssrMiddleware(req: Request, res: Response, next: NextFunction) {
  if (req.url.startsWith('/api')) {
    next()
    return
  }

  const vite = req.app.locals.settings.vite as ViteDevServer | undefined
  const url = req.originalUrl

  try {
    let template: string
    if (isDev) {
      template = await vite!.transformIndexHtml(
        url,
        fs.readFileSync(path.resolve(srcPath, 'index.html'), 'utf-8'),
      )
    } else {
      if (!prodTemplate) {
        prodTemplate = fs.readFileSync(
          path.resolve(distPath, 'index.html'),
          'utf-8',
        )
      }
      template = prodTemplate
    }

    const { render, createStore } = await loadSsrModule(vite ?? null)

    const store = createStore()

    const cacheKey = 'customsd'
    const cache = createCache({ key: cacheKey })
    const { extractCritical } = createEmotionServer(cache)

    const appHtml = await render(url, cache, store)
    const { html, css, ids } = extractCritical(appHtml)

    const stateJson = JSON.stringify(store.getState())
      .replace(/</g, '\\u003c')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029')
    const appStore = `<script>window.__PRELOADED_STATE__ = ${stateJson}</script>`

    const finalHtml = template
      .replace('<!--ssr-outlet-->', html)
      .replace(
        '</head>',
        `${appStore}<style data-emotion="${cacheKey} ${ids.join(' ')}">${css}</style></head>`,
      )

    res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml)
  } catch (e) {
    if (isDev) vite?.ssrFixStacktrace(e as Error)
    next(e)
  }
}

export default ssrMiddleware
