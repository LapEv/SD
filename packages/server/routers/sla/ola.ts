import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { olaService } from 'services/index.services'

export const olaRouter = (apiRouter: Router) => {
  const service = new olaService()

  const router: Router = Router()

  router.get(
    '/getOLA',
    roleMiddleware(['getOLA', 'ADMIN', 'SUPERADMIN']),
    service.getOLA,
  )
  router.get(
    '/getAllOLA',
    roleMiddleware(['getAllOLA', 'ADMIN', 'SUPERADMIN']),
    service.getAllOLA,
  )
  router.post(
    '/newOLA',
    roleMiddleware(['newOLA', 'ADMIN', 'SUPERADMIN']),
    service.newOLA,
  )
  router.post(
    '/deleteOLA',
    roleMiddleware(['deleteOLA', 'SUPERADMIN']),
    service.deleteOLA,
  )
  router.delete(
    '/fullDeleteOLA',
    roleMiddleware(['fullDeleteOLA', 'SUPERADMIN']),
    service.fullDeleteOLA,
  )
  router.post(
    '/pullOLAFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullOLAFromArchive']),
    service.pullOLAFromArchive,
  )
  router.post(
    '/changeOLA',
    roleMiddleware(['changeOLA', 'ADMIN', 'SUPERADMIN']),
    service.changeOLA,
  )

  apiRouter.use('/sla', router)
}
