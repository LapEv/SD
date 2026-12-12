import { Router } from 'express'
import { authMiddleware } from 'middleware/authMiddleware'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { systemService } from 'services/index.services'

export const systemRouter = (apiRouter: Router) => {
  const service = new systemService()

  const router: Router = Router()

  router.get(
    '/getSystem',
    roleMiddleware(['SUPERADMIN', 'ADMIN']),
    service.getSystem,
  )
  router.post('/setSystem', roleMiddleware(['SUPERADMIN']), service.setSystem)
  router.post(
    '/changePasswordSystem',
    authMiddleware,
    service.changePasswordSystem,
  )
  router.post(
    '/generatePassword',
    roleMiddleware(['SUPERADMIN', 'ADMIN', 'generatePassword']),
    service.generatePassword,
  )
  apiRouter.use('/system', router)
}
