import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { clientService } from 'services/index.services'

export const clientsRouter = (apiRouter: Router) => {
  const service = new clientService()

  const router: Router = Router()

  router.get(
    '/getAllClients',
    roleMiddleware(['getAllClients', 'ADMIN', 'SUPERADMIN']),
    service.getAllClients,
  )
  router.get(
    '/getClients',
    roleMiddleware(['getClients', 'ADMIN', 'SUPERADMIN']),
    service.getClients,
  )
  router.post(
    '/newClient',
    roleMiddleware(['newClient', 'ADMIN', 'SUPERADMIN']),
    service.newClient,
  )
  router.delete(
    '/deleteClient',
    roleMiddleware(['deleteClient', 'SUPERADMIN']),
    service.deleteClient,
  )
  router.delete(
    '/fulldeleteClient',
    roleMiddleware(['fulldeleteClient', 'SUPERADMIN']),
    service.fulldeleteClient,
  )
  router.post(
    '/changeClient',
    roleMiddleware(['changeClient', 'ADMIN', 'SUPERADMIN']),
    service.changeClient,
  )
  router.post(
    '/pullClientFromArchive',
    roleMiddleware(['pullClientFromArchive', 'SUPERADMIN']),
    service.pullClientFromArchive,
  )

  apiRouter.use('/client', router)
}
