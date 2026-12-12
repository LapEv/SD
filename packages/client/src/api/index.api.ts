export {
  getClassifierEquipments,
  newClassifierEquipment,
  deleteClassifierEquipment,
  changeClassifierEquipment,
} from './classifiers/classifierEquipment'
export {
  getTypicalMalfunctions,
  getTypicalMalfunctionsById,
  newTypicalMalfunction,
  deleteTypicalMalfunction,
  changeTypicalMalfunction,
} from './classifiers/typicalMalfunctions'
export {
  getClassifierModels,
  getClassifierModelsById,
  newClassifierModel,
  deleteClassifierModel,
  changeClassifierModel,
  changeModelsInTypicalMalfunction,
} from './classifiers/classifierModel'
export {
  getClientGroups,
  newClientGroup,
  deleteClientGroup,
  changeClientGroup,
} from './clients/clientsGroup'
export {
  getClients,
  newClient,
  deleteClient,
  changeClient,
  changeClientAvatar,
  deleteClientAvatar,
} from './clients/clients'
export { newContact, changeContact } from './clients/contacts'
export {
  getContracts,
  getContractsByClientID,
  newContract,
  newContractName,
  deleteContract,
  changeContract,
} from './clients/contracts'
export {
  getDepartments,
  newDepartment,
  deleteDepartment,
  changeNameDepartment,
} from './structure/departments'
export {
  getDivisions,
  newDivision,
  deleteDivision,
  changeNameDivision,
} from './structure/divisions'
export {
  getINCsByFieldEngineer,
  getINCbyID,
  changeINCAddEngineerFiles,
  changeStatusDoneSVR,
} from './engineer/engineer'
export {
  getFilesData,
  getFile,
  getViewFile,
  getAvatar,
  getClientAvatar,
  getAvatarByClientId,
  getAvatarListUser,
  getAvatarListClient,
  uploadFiles,
} from './files/files'
export {
  getIncidentStatuses,
  newIncidentStatuses,
  deleteIncidentStatuses,
  changeIncidentStatuses,
  changeStateIncidentStatuses,
} from './incidents/incindentStatuses'
export {
  getTypesCompletedWork,
  newTypeCompletedWork,
  deleteTypesCompletedWork,
  changeTypesCompletedWork,
} from './incidents/typesCompletedWork'
export {
  getTypesOfWork,
  newTypeOfWork,
  deleteTypesOfWork,
  changeTypesOfWork,
} from './incidents/typesOfWork'
export {
  getINC,
  getINCs,
  getINCsByDate,
  newINC,
  changeExecutorSVR,
  changeResponsibleSVR,
  changeStatusSVR,
  changeINC,
  changeINCAddFiles,
  checkForCloseINC,
} from './incidents/Incident'
export {
  getRegions,
  newRegion,
  deleteRegion,
  changeRegion,
} from './objects/region'
export {
  getAddresses,
  newAddress,
  newAddressForObject,
  deleteAddress,
  changeAddress,
} from './objects/address'
export {
  getObjects,
  newObject,
  deleteObjects,
  changeObject,
} from './objects/objects'
export { getRoles, newRole, deleteRoles, changeNameRole } from './roles/roles'
export {
  getRolesGroup,
  getRolesGroupNotRoles,
  newRolesGroup,
  deleteRolesGroup,
  changeRolesGroup,
  changeNameRolesGroup,
  getRolesGroupByID,
} from './roles/rolesGroup'
export { getOLA, newOLA, deleteOLA, changeOLA } from './sla/ola'
export { getSLA, newSLA, deleteSLA, changeSLA } from './sla/sla'
export {
  getSystem,
  setSystem,
  changePasswordSystem,
  generatePassword,
} from './system/system'
export {
  signin,
  signup,
  newUser,
  getUserInfo,
  GetActiveUsers,
  GetDispatchers,
  GetFieldEngineers,
  CheckUser,
  updateProfile,
  ChangeAvatar,
  changePassword,
  resetPassword,
  changeUserAppOptions,
  changeUserAppOptionsNoMessage,
  getUserStatus,
  deleteUser,
  updateUser,
  deleteAvatar,
} from './users/user'
