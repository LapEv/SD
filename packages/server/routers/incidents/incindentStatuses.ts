import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { incindentStatusesService } from 'services/index.services'

export const incidentStatusesRouter = (apiRouter: Router) => {
  const service = new incindentStatusesService()

  const router: Router = Router()

  router.get(
    '/getIncidentStatuses',
    roleMiddleware([
      'getIncidentStatuses',
      'ADMIN',
      'SUPERADMIN',
      'Dispatcher',
      'FieldEngineers',
    ]),
    service.getIncidentStatuses,
  )
  router.get(
    '/getAllIncidentStatuses',
    roleMiddleware(['getAllIncidentStatuses', 'ADMIN', 'SUPERADMIN']),
    service.getAllIncidentStatuses,
  )
  router.post(
    '/newIncidentStatuses',
    roleMiddleware(['newIncidentStatuses', 'ADMIN', 'SUPERADMIN']),
    service.newIncidentStatuses,
  )
  router.post(
    '/deleteIncidentStatuses',
    roleMiddleware(['deleteIncidentStatuses', 'SUPERADMIN']),
    service.deleteIncidentStatuses,
  )
  router.delete(
    '/fullDeleteIncidentStatuses',
    roleMiddleware(['fullDeleteIncidentStatuses', 'SUPERADMIN']),
    service.fullDeleteIncidentStatuses,
  )
  router.post(
    '/pullIncidentStatusesFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullIncidentStatusesFromArchive']),
    service.pullIncidentStatusesFromArchive,
  )
  router.post(
    '/changeIncidentStatuses',
    roleMiddleware(['changeIncidentStatuses', 'SUPERADMIN']),
    service.changeIncidentStatuses,
  )
  router.post(
    '/changeStateIncidentStatuses',
    roleMiddleware(['changeStateIncidentStatuses', 'SUPERADMIN']),
    service.changeStateIncidentStatuses,
  )

  apiRouter.use('/incidents', router)
}
