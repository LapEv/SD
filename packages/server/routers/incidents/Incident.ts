import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { incidentService } from 'services/index.services'

export const incidentRouter = (apiRouter: Router) => {
  const service = new incidentService()

  const router: Router = Router()

  router.get(
    '/getFilter',
    roleMiddleware(['getFilter', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getFilter,
  )
  router.get(
    '/getINC',
    roleMiddleware(['getINC', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getINC,
  )
  router.get(
    '/getINCs',
    roleMiddleware(['getINCs', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getINCs,
  )
  router.get(
    '/getINCsByDate',
    roleMiddleware(['getINCsByDate', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getINCsByDate,
  )
  router.get(
    '/getAllINC',
    roleMiddleware(['getAllINC', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.getAllINC,
  )
  router.post(
    '/newINC',
    roleMiddleware(['newINC', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.newINC,
  )
  router.post(
    '/deleteINC',
    roleMiddleware(['deleteINC', 'SUPERADMIN']),
    service.deleteINC,
  )
  router.delete(
    '/fullDeleteINC',
    roleMiddleware(['fullDeleteINC', 'SUPERADMIN']),
    service.fullDeleteINC,
  )
  router.post(
    '/pullINCFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullINCFromArchive']),
    service.pullINCFromArchive,
  )
  router.post(
    '/changeINC',
    roleMiddleware([
      'changeINC',
      'AdministrationCCA',
      'ADMIN',
      'Dispatcher',
      'SUPERADMIN',
    ]),
    service.changeINC,
  )
  router.post(
    '/changeINCAddFiles',
    roleMiddleware([
      'changeINC',
      'AdministrationCCA',
      'ADMIN',
      'Dispatcher',
      'SUPERADMIN',
      'FieldEngineers',
    ]),
    service.changeINCAddFiles,
  )
  router.post(
    '/changeExecutor',
    roleMiddleware(['changeExecutor', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.changeExecutor,
  )
  router.post(
    '/changeResponsible',
    roleMiddleware(['changeResponsible', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.changeResponsible,
  )
  router.post(
    '/changeStatus',
    roleMiddleware(['changeStatus', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.changeStatus,
  )
  router.post(
    '/changeUserClosingCheck',
    roleMiddleware([
      'changeUserClosingCheck',
      'SUPERADMIN',
      'ADMIN',
      'Dispatcher',
    ]),
    service.changeUserClosingCheck,
  )
  router.post(
    '/changeUserClosing',
    roleMiddleware(['changeUserClosing', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.changeUserClosing,
  )
  router.post(
    '/changeComment',
    roleMiddleware(['changeComment', 'SUPERADMIN', 'ADMIN', 'Dispatcher']),
    service.changeComment,
  )
  router.get(
    '/getTimeSLAs',
    roleMiddleware(['ADMIN', 'SUPERADMIN', 'Dispatcher']),
    service.getTimeSLAs,
  )
  router.post(
    '/changeTimeSLAs',
    roleMiddleware(['ADMIN', 'SUPERADMIN', 'Dispatcher']),
    service.changeTimeSLAs,
  )
  router.get(
    '/checkForCloseINC',
    roleMiddleware(['ADMIN', 'SUPERADMIN', 'Dispatcher']),
    service.checkForCloseINC,
  )
  apiRouter.use('/incidents', router)
}
