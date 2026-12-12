import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { classifierModelsService } from 'services/index.services'

export const classifierModelsRouter = (apiRouter: Router) => {
  const service = new classifierModelsService()

  const router: Router = Router()
  router.get(
    '/getClassifierModels',
    roleMiddleware(['getClassifierModels', 'ADMIN', 'SUPERADMIN']),
    service.getClassifierModels,
  )
  router.post(
    '/getClassifierModelsById',
    roleMiddleware(['getClassifierModelsById', 'ADMIN', 'SUPERADMIN']),
    service.getClassifierModelsById,
  )
  router.get(
    '/getAllClassifierModels',
    roleMiddleware(['getAllClassifierModels', 'ADMIN', 'SUPERADMIN']),
    service.getAllClassifierModels,
  )
  router.post(
    '/newClassifierModel',
    roleMiddleware(['newClassifierModel', 'ADMIN', 'SUPERADMIN']),
    service.newClassifierModel,
  )
  router.post(
    '/deleteClassifierModel',
    roleMiddleware(['deleteClassifierModel', 'SUPERADMIN']),
    service.deleteClassifierModel,
  )
  router.delete(
    '/fullDeleteClassifierModel',
    roleMiddleware(['fullDeleteClassifierModel', 'SUPERADMIN']),
    service.fullDeleteClassifierModel,
  )
  router.post(
    '/pullClassifierModelFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullClassifierModelFromArchive']),
    service.pullClassifierModelFromArchive,
  )
  router.post(
    '/changeClassifierModel',
    roleMiddleware(['changeClassifierModel', 'ADMIN', 'SUPERADMIN']),
    service.changeClassifierModel,
  )

  apiRouter.use('/classifier', router)
}
