import { Router } from 'express'
import { roleMiddleware } from 'middleware/roleMiddleware'
import { departmentService } from 'services/index.services'

export const departmentsRouter = (apiRouter: Router) => {
  const service = new departmentService()

  const router: Router = Router()

  router.post(
    '/newDepartment',
    roleMiddleware(['newDepartment', 'ADMIN', 'SUPERADMIN']),
    service.newDepartment,
  )
  router.get(
    '/getDepartments',
    roleMiddleware(['getDepartments', 'ALL']),
    service.getDepartments,
  )
  router.get(
    '/getAllDepartments',
    roleMiddleware(['getAllDepartments', 'ADMIN', 'SUPERADMIN']),
    service.getAllDepartments,
  )
  router.post(
    '/deleteDepartment',
    roleMiddleware(['deleteDepartment', 'SUPERADMIN', 'ADMIN']),
    service.deleteDepartment,
  )
  router.post(
    '/pullDepartmentFromArchive',
    roleMiddleware(['pullDepartmentFromArchive', 'SUPERADMIN', 'ADMIN']),
    service.pullDepartmentFromArchive,
  )
  router.delete(
    '/fullDeleteDepartment',
    roleMiddleware(['fullDeleteDepartment', 'SUPERADMIN']),
    service.fullDeleteDepartment,
  )
  router.post(
    '/updateDepartment',
    roleMiddleware(['updateDepartment', 'ADMIN', 'SUPERADMIN']),
    service.updateDepartment,
  )
  router.post(
    '/changeNameDepartment',
    roleMiddleware(['changeNameDepartment', 'ADMIN', 'SUPERADMIN']),
    service.changeNameDepartment,
  )

  apiRouter.use('/structure', router)
}
