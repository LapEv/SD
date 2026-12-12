import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { typesCompletedWorkService } from 'services/index.services'

export const typesCompletedWorkRouter = (apiRouter: Router) => {
  const service = new typesCompletedWorkService()

  const router: Router = Router()

  router.get(
    '/getTypesCompletedWork',
    roleMiddleware([
      'getTypesCompletedWork',
      'ADMIN',
      'SUPERADMIN',
      'FieldEngineers',
      'Dispatcher',
    ]),
    service.getTypesCompletedWork,
  )
  router.get(
    '/getAllTypesCompletedWork',
    roleMiddleware(['getAllTypesCompletedWork', 'ADMIN', 'SUPERADMIN']),
    service.getAllTypesCompletedWork,
  )
  router.post(
    '/newTypeCompletedWork',
    roleMiddleware(['newTypeCompletedWork', 'ADMIN', 'SUPERADMIN']),
    service.newTypeCompletedWork,
  )
  router.post(
    '/deleteTypesCompletedWork',
    roleMiddleware(['deleteTypesCompletedWork', 'SUPERADMIN']),
    service.deleteTypesCompletedWork,
  )
  router.delete(
    '/fullDeleteTypesCompletedWork',
    roleMiddleware(['fullDeleteTypesCompletedWork', 'SUPERADMIN']),
    service.fullDeleteTypesCompletedWork,
  )
  router.post(
    '/pullTypesCompletedWorkFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullTypesCompletedWorkFromArchive']),
    service.pullTypesCompletedWorkFromArchive,
  )
  router.post(
    '/changeTypesCompletedWork',
    roleMiddleware(['changeTypesCompletedWork', 'ADMIN', 'SUPERADMIN']),
    service.changeTypesCompletedWork,
  )

  apiRouter.use('/incidents', router)
}
