import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { typicalMalfunctionsService } from 'services/index.services'

export const typicalMalfunctionsRouter = (apiRouter: Router) => {
  const service = new typicalMalfunctionsService()

  const router: Router = Router()
  router.get(
    '/getTypicalMalfunctions',
    roleMiddleware(['getTypicalMalfunctions', 'ADMIN', 'SUPERADMIN']),
    service.getTypicalMalfunctions,
  )
  router.post(
    '/getTypicalMalfunctionsById',
    roleMiddleware(['getTypicalMalfunctionsById', 'ADMIN', 'SUPERADMIN']),
    service.getTypicalMalfunctionsById,
  )
  router.get(
    '/getAllTypicalMalfunctions',
    roleMiddleware(['getAllTypicalMalfunctions', 'ADMIN', 'SUPERADMIN']),
    service.getAllTypicalMalfunctions,
  )
  router.post(
    '/newTypicalMalfunction',
    roleMiddleware(['newTypicalMalfunction', 'ADMIN', 'SUPERADMIN']),
    service.newTypicalMalfunction,
  )
  router.post(
    '/deleteTypicalMalfunction',
    roleMiddleware(['deleteTypicalMalfunction', 'SUPERADMIN']),
    service.deleteTypicalMalfunction,
  )
  router.delete(
    '/fullDeleteTypicalMalfunction',
    roleMiddleware(['fullDeleteTypicalMalfunction', 'SUPERADMIN']),
    service.fullDeleteTypicalMalfunction,
  )
  router.post(
    '/pullTypicalMalfunctionFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullTypicalMalfunctionFromArchive']),
    service.pullTypicalMalfunctionFromArchive,
  )
  router.post(
    '/changeTypicalMalfunction',
    roleMiddleware(['changeTypicalMalfunction', 'ADMIN', 'SUPERADMIN']),
    service.changeTypicalMalfunction,
  )

  apiRouter.use('/classifier', router)
}
