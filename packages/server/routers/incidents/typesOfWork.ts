import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { typesOfWorkService } from 'services/index.services'

export const typesOfWorkRouter = (apiRouter: Router) => {
  const service = new typesOfWorkService()

  const router: Router = Router()

  router.get(
    '/getTypesOfWork',
    roleMiddleware(['getTypesOfWork', 'ADMIN', 'SUPERADMIN']),
    service.getTypesOfWork,
  )
  router.get(
    '/getAllTypesOfWork',
    roleMiddleware(['getAllTypesOfWork', 'ADMIN', 'SUPERADMIN']),
    service.getAllTypesOfWork,
  )
  router.post(
    '/newTypeOfWork',
    roleMiddleware(['newTypeOfWork', 'ADMIN', 'SUPERADMIN']),
    service.newTypeOfWork,
  )
  router.post(
    '/deleteTypesOfWork',
    roleMiddleware(['deleteTypesOfWork', 'SUPERADMIN']),
    service.deleteTypesOfWork,
  )
  router.delete(
    '/fullDeleteTypesOfWork',
    roleMiddleware(['fullDeleteTypesOfWork', 'SUPERADMIN']),
    service.fullDeleteTypesOfWork,
  )
  router.post(
    '/pullTypesOfWorkFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullTypesOfWorkFromArchive']),
    service.pullTypesOfWorkFromArchive,
  )
  router.post(
    '/changeTypesOfWork',
    roleMiddleware(['changeTypesOfWork', 'ADMIN', 'SUPERADMIN']),
    service.changeTypesOfWork,
  )

  apiRouter.use('/incidents', router)
}
