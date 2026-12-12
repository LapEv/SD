import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { rolesGroupService } from 'services/index.services'

export const rolesGroupRouter = (apiRouter: Router) => {
  const service = new rolesGroupService()

  const router: Router = Router()

  router.post(
    '/newRolesGroup',
    roleMiddleware(['addNewRolesGroup', 'ADMIN', 'SUPERADMIN']),
    service.newRolesGroup,
  )
  router.post(
    '/deleteRolesGroup',
    roleMiddleware(['deleteRolesGroup', 'SUPERADMIN']),
    service.deleteRolesGroup,
  )
  router.delete(
    '/fullDeleteRolesGroup',
    roleMiddleware(['fullDeleteRolesGroup', 'SUPERADMIN']),
    service.fullDeleteRolesGroup,
  )
  router.post(
    '/changeRolesGroup',
    roleMiddleware(['changeRolesGroup', 'ADMIN', 'SUPERADMIN']),
    service.changeRolesGroup,
  )
  router.post(
    '/changeNameRolesGroup',
    roleMiddleware(['changeNameRolesGroup', 'ADMIN', 'SUPERADMIN']),
    service.changeNameRolesGroup,
  )
  router.get('/getRolesGroup', service.getRolesGroup)
  router.get('/getAllRolesGroup', service.getAllRolesGroup)
  router.get('/getRolesGroupNotRoles', service.getRolesGroupNotRoles)
  router.get('/getAllRolesGroupNotRoles', service.getAllRolesGroupNotRoles)
  router.post(
    '/pullRolesGroupFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullRolesGroupFromArchive']),
    service.pullRolesGroupFromArchive,
  )
  router.post(
    '/getRolesGroupByID',
    roleMiddleware(['getRolesGroupByID', 'ADMIN', 'SUPERADMIN']),
    service.getRolesGroupByID,
  )
  apiRouter.use('/role', router)
}
