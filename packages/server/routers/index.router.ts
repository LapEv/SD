import { Router } from 'express'
import { classifierEquipmentsRouter } from './classifiers/classifierEquipments'
import { classifierModelsRouter } from './classifiers/classifierModels'
import { typicalMalfunctionsRouter } from './classifiers/typicalMalfunctions'
import { clientsRouter } from './clients/clients'
import { clientsGroupRouter } from './clients/clientsGroup'
import { contactsRouter } from './clients/contacts'
import { contractsRouter } from './clients/contracts'
import { departmentsRouter } from './divisions/departments'
import { divisionsRouter } from './divisions/divisions'
import { engineerRouter } from './engineer/engineer'
import { filesRouter } from './files/files'
import { incidentStatusesRouter } from './incidents/incindentStatuses'
import { typesOfWorkRouter } from './incidents/typesOfWork'
import { typesCompletedWorkRouter } from './incidents/typesCompletedWork'
import { incidentLogsRouter } from './incidents/incidentLogs'
import { incidentRouter } from './incidents/Incident'
import { regionsRouter } from './objects/regions'
import { addressRouter } from './objects/address'
import { objectsRouter } from './objects/objectsRouter'
import { rolesRouter } from './roles/roles'
import { rolesGroupRouter } from './roles/rolesGroup'
import { slaRouter } from './sla/sla'
import { olaRouter } from './sla/ola'
import { systemRouter } from './system/system'
import { userCategoryRouter } from './users/userCategory'
import { userRouter } from './users/users'

export const apiRouter: Router = Router()

userRouter(apiRouter)
rolesRouter(apiRouter)
rolesGroupRouter(apiRouter)
divisionsRouter(apiRouter)
departmentsRouter(apiRouter)
userCategoryRouter(apiRouter)
addressRouter(apiRouter)
clientsRouter(apiRouter)
clientsGroupRouter(apiRouter)
classifierEquipmentsRouter(apiRouter)
classifierModelsRouter(apiRouter)
typicalMalfunctionsRouter(apiRouter)
slaRouter(apiRouter)
olaRouter(apiRouter)
contactsRouter(apiRouter)
contractsRouter(apiRouter)
objectsRouter(apiRouter)
regionsRouter(apiRouter)
incidentLogsRouter(apiRouter)
incidentStatusesRouter(apiRouter)
typesOfWorkRouter(apiRouter)
typesCompletedWorkRouter(apiRouter)
incidentRouter(apiRouter)
filesRouter(apiRouter)
systemRouter(apiRouter)
engineerRouter(apiRouter)
