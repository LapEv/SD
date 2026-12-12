import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { userCategoryService } from 'services/index.services'

export const userCategoryRouter = (apiRouter: Router) => {
  const service = new userCategoryService()

  const router: Router = Router()

  router.post(
    '/setNewUserStatus',
    roleMiddleware(['setNewUserStatus', 'ADMIN', 'SUPERADMIN']),
    service.setNewUserStatus,
  )
  router.get(
    '/getUserStatus',
    roleMiddleware(['getUserStatus', 'ADMIN', 'SUPERADMIN']),
    service.getUserStatus,
  )
  router.post(
    '/deleteUserStatus',
    roleMiddleware(['deleteUserStatus', 'SUPERADMIN']),
    service.deleteUserStatus,
  )
  router.delete(
    '/fullDeleteUserStatus',
    roleMiddleware(['fullDeleteUserStatus', 'SUPERADMIN']),
    service.fullDeleteUserStatus,
  )

  apiRouter.use('/user', router)
}
