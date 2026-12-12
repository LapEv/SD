import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { incidentLogsService } from 'services/index.services'

export const incidentLogsRouter = (apiRouter: Router) => {
  const service = new incidentLogsService()

  const router: Router = Router()

  router.get(
    '/getINCLogs',
    roleMiddleware(['getINCLogs', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getINCLogs,
  )
  router.get(
    '/getAllINCLogs',
    roleMiddleware(['getAllINCLogs', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getAllINCLogs,
  )

  apiRouter.use('/incidents', router)
}
