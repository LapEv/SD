import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { classifierEquipmentsService } from 'services/index.services'

export const classifierEquipmentsRouter = (apiRouter: Router) => {
  const service = new classifierEquipmentsService()

  const router: Router = Router()

  router.get(
    '/getClassifierEquipments',
    roleMiddleware(['getClassifierEquipments', 'ADMIN', 'SUPERADMIN']),
    service.getClassifierEquipments,
  )
  router.get(
    '/getAllClassifierEquipments',
    roleMiddleware(['getAllClassifierEquipments', 'ADMIN', 'SUPERADMIN']),
    service.getAllClassifierEquipments,
  )
  router.post(
    '/newClassifierEquipment',
    roleMiddleware(['newClassifierEquipment', 'ADMIN', 'SUPERADMIN']),
    service.newClassifierEquipment,
  )
  router.post(
    '/deleteClassifierEquipment',
    roleMiddleware(['deleteClassifierEquipment', 'SUPERADMIN']),
    service.deleteClassifierEquipment,
  )
  router.delete(
    '/fullDeleteClassifierEquipment',
    roleMiddleware(['fullDeleteClassifierEquipment', 'SUPERADMIN']),
    service.fullDeleteClassifierEquipment,
  )
  router.post(
    '/pullClassifierEquipmentFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullClassifierEquipmentFromArchive']),
    service.pullClassifierEquipmentFromArchive,
  )
  router.post(
    '/changeClassifierEquipment',
    roleMiddleware(['changeClassifierEquipment', 'ADMIN', 'SUPERADMIN']),
    service.changeClassifierEquipment,
  )

  apiRouter.use('/classifier', router)
}
