import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { addressService } from 'services/index.services'

export const addressRouter = (apiRouter: Router) => {
  const service = new addressService()

  const router: Router = Router()

  router.get(
    '/getAddresses',
    roleMiddleware(['getAddresses', 'ADMIN', 'SUPERADMIN']),
    service.getAddresses,
  )
  router.get(
    '/getAllAddresses',
    roleMiddleware(['getAllAddresses', 'ADMIN', 'SUPERADMIN']),
    service.getAllAddresses,
  )
  router.post(
    '/newAddress',
    roleMiddleware(['newAddress', 'ADMIN', 'SUPERADMIN']),
    service.newAddress,
  )
  router.post(
    '/newAddressForObject',
    roleMiddleware([
      'newAddressForObject',
      'ADMIN',
      'SUPERADMIN',
      'AdministrationCCA',
    ]),
    service.newAddressForObject,
  )
  router.post(
    '/deleteAddress',
    roleMiddleware(['deleteAddress', 'SUPERADMIN']),
    service.deleteAddress,
  )
  router.delete(
    '/fullDeleteAddress',
    roleMiddleware(['fullDeleteAddress', 'SUPERADMIN']),
    service.fullDeleteAddress,
  )
  router.post(
    '/pullAddressFromArchive',
    roleMiddleware(['SUPERADMIN', 'pullAddressFromArchive']),
    service.pullAddressFromArchive,
  )
  router.post(
    '/changeAddress',
    roleMiddleware(['changeAddress', 'ADMIN', 'SUPERADMIN']),
    service.changeAddress,
  )

  apiRouter.use('/addresses', router)
}
