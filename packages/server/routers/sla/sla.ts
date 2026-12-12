import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { slaService } from 'services/index.services'

export const slaRouter = (apiRouter: Router) => {
  const service = new slaService()

  const router: Router = Router()

  router.get(
    '/getSLA',
    roleMiddleware(['getSLA', 'ADMIN', 'SUPERADMIN']),
    service.getSLA,
  )
  router.get(
    '/getAllSLA',
    roleMiddleware(['getAllSLA', 'ADMIN', 'SUPERADMIN']),
    service.getAllSLA,
  )
  router.post(
    '/newSLA',
    roleMiddleware(['newSLA', 'ADMIN', 'SUPERADMIN']),
    service.newSLA,
  )
  router.post(
    '/deleteSLA',
    roleMiddleware(['deleteSLA', 'SUPERADMIN']),
    service.deleteSLA,
  )
  router.delete(
    '/fullDeleteSLA',
    roleMiddleware(['fullDeleteSLA', 'SUPERADMIN']),
    service.fullDeleteSLA,
  )
  router.post(
    '/pullSLAFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullSLAFromArchive']),
    service.pullSLAFromArchive,
  )
  router.post(
    '/changeSLA',
    roleMiddleware(['changeSLA', 'ADMIN', 'SUPERADMIN']),
    service.changeSLA,
  )

  apiRouter.use('/sla', router)
}
