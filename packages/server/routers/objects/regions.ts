import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { regionsService } from 'services/index.services'

export const regionsRouter = (apiRouter: Router) => {
  const service = new regionsService()

  const router: Router = Router()

  router.get(
    '/getRegions',
    roleMiddleware(['getRegions', 'ADMIN', 'SUPERADMIN']),
    service.getRegions,
  )
  router.get(
    '/getAllRegions',
    roleMiddleware(['getAllRegions', 'ADMIN', 'SUPERADMIN']),
    service.getAllRegions,
  )

  router.post(
    '/newRegion',
    roleMiddleware(['newRegion', 'ADMIN', 'SUPERADMIN']),
    service.newRegion,
  )
  router.post(
    '/deleteRegion',
    roleMiddleware(['deleteRegion', 'SUPERADMIN']),
    service.deleteRegion,
  )
  router.delete(
    '/fullDeleteRegion',
    roleMiddleware(['fullDeleteRegion', 'SUPERADMIN']),
    service.fullDeleteRegion,
  )
  router.post(
    '/pullRegionFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullRegionFromArchive']),
    service.pullRegionFromArchive,
  )
  router.post(
    '/changeRegion',
    roleMiddleware(['changeRegion', 'ADMIN', 'SUPERADMIN']),
    service.changeRegion,
  )

  apiRouter.use('/addresses', router)
}
