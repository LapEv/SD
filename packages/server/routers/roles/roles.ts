import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { rolesService } from 'services/index.services'

export const rolesRouter = (apiRouter: Router) => {
  const service = new rolesService()

  const router: Router = Router()

  router.post(
    '/newRole',
    roleMiddleware(['addNewRole', 'ADMIN', 'SUPERADMIN']),
    service.newRole,
  )
  router.post(
    '/deleteRoles',
    roleMiddleware(['deleteRoles', 'SUPERADMIN']),
    service.deleteRoles,
  )
  router.delete(
    '/fullDeleteRole',
    roleMiddleware(['fullDeleteRole', 'SUPERADMIN']),
    service.fullDeleteRole,
  )
  router.post(
    '/changeNameRole',
    roleMiddleware(['changeNameRole', 'ADMIN', 'SUPERADMIN']),
    service.changeNameRole,
  )

  router.get('/getRoles', service.getRoles)
  router.get('/getAllRoles', service.getAllRoles)

  router.post(
    '/pullRoleFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullRoleFromArchive']),
    service.pullRoleFromArchive,
  )

  apiRouter.use('/role', router)
}
