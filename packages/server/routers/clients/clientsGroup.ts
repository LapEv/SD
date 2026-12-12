import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { clientGroupService } from 'services/index.services'

export const clientsGroupRouter = (apiRouter: Router) => {
  const service = new clientGroupService()

  const router: Router = Router()

  router.get(
    '/getClientGroups',
    roleMiddleware(['getClientGroups', 'ADMIN', 'SUPERADMIN']),
    service.getClientGroups,
  )
  router.get(
    '/getAllClientGroups',
    roleMiddleware(['getAllClientGroups', 'ADMIN', 'SUPERADMIN']),
    service.getAllClientGroups,
  )
  router.post(
    '/newClientGroup',
    roleMiddleware(['newClientGroup', 'ADMIN', 'SUPERADMIN']),
    service.newClientGroup,
  )
  router.delete(
    '/deleteClientGroup',
    roleMiddleware(['deleteClientGroup', 'SUPERADMIN']),
    service.deleteClientGroup,
  )
  router.delete(
    '/fulldeleteClientsGroup',
    roleMiddleware(['fulldeleteClientsGroup', 'SUPERADMIN']),
    service.fulldeleteClientsGroup,
  )
  router.post(
    '/pullClientsGroupFromArchive',
    roleMiddleware(['pullClientsGroupFromArchive', 'SUPERADMIN']),
    service.pullClientsGroupFromArchive,
  )
  router.post(
    '/changeClientGroup',
    roleMiddleware(['changeClientGroup', 'ADMIN', 'SUPERADMIN']),
    service.changeClientGroup,
  )

  apiRouter.use('/client', router)
}
