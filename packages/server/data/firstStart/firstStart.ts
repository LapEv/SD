import bcrypt from 'bcryptjs'
import {
  AddressesRepos,
  ClassifierEquipmentRepos,
  ClassifierModelsRepos,
  ClientsRepos,
  DepartmentsRepos,
  DivisionsRepos,
  IncidentRepos,
  IncidentStatusesRepos,
  ObjectsRepos,
  OLARepos,
  RegionsRepos,
  RolesGroupRepos,
  RolesRepos,
  sequelize,
  SLARepos,
  SystemRepos,
  ThroughModelRolesGroupRepos,
  ThroughModelTypMalfunctionsRepos,
  TypesCompletedWorkRepos,
  TypesOfWorkRepos,
  TypicalMalfunctionsRepos,
  UserCategoryRepos,
  UsersRepos,
} from 'db'
import {
  IAddresses,
  IClassifierEquipment,
  IClassifierModels,
  IDepartment,
  IDivision,
  IRegions,
  IRoles,
  ITypesOfWork,
  ITypicalMalfunctions,
  RolesGroup,
} from 'models/index.models'
import {
  systemStartData,
  equipmentsStartData,
  modelsStartData,
  typ_malfunctionsStartData,
  addressesStartData,
  regionsStartData,
  departmentStartData,
  divisionStartData,
  rolesGroupStartData,
  rolesStartData,
  userStartData,
  clientsStartData,
  objectsStartData,
  slaStartData,
  AZStartData,
  userCategoryStartData,
  typesCompletedWorkStartData,
  incStatusesStartData,
  typesOfWorkStartData,
} from './index.startData'

export const firstStart = async () => {
  try {
    const AllDelete = false
    if (AllDelete) {
      console.log('Full Delete!')
      await sequelize.drop({ cascade: true })
      return
    }

    console.log('Check for tables!')
    const rolesGroup = await RolesGroupRepos.getAll()
    const roles = await RolesRepos.getAll()
    const divisions = await DivisionsRepos.getAll()
    const department = await DivisionsRepos.getAll()
    const users = await UsersRepos.getAll()
    const regions = await RegionsRepos.getAll()
    const addresses = await AddressesRepos.getAll()
    const equipments = await ClassifierEquipmentRepos.getAll()
    const models = await ClassifierModelsRepos.getAll()
    const typ_malfunctions = await TypicalMalfunctionsRepos.getAll()
    const sla = await SLARepos.getAll()
    const ola = await OLARepos.getAll()
    const clients = await ClientsRepos.getAll()
    const incs = await IncidentRepos.getAll()
    const incStatuses = await IncidentStatusesRepos.getAll()
    const typesOfWork = await TypesOfWorkRepos.getAll()
    const typesCompletedWork = await TypesCompletedWorkRepos.getAll()
    const system = await SystemRepos.getAll()

    console.log('End Check for tables!!')

    const deleteClients = false
    if (deleteClients) {
      console.log('Delete Clients')
      await ClientsRepos.drop({ cascade: true })
    } else {
      console.log('Check Clients')
      if (clients.length) {
        console.log(
          'Первый запуск таблиц Clients невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Create Clients')
        await ClientsRepos.bulkCreate(clientsStartData)
      }
    }

    const deleteAddress = false
    if (deleteAddress) {
      console.log('Delete Addresses')
      await AddressesRepos.drop({ cascade: true })
      await RegionsRepos.drop({ cascade: true })
      await ObjectsRepos.drop({ cascade: true })
    } else {
      console.log('Check Addresses & Regions')
      if (addresses.length || regions.length) {
        console.log(
          'Первый запуск таблиц Address и Regions невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Create Addresses & Regions')
        if (!regions.length) {
          const newRegions = (await RegionsRepos.bulkCreate(
            regionsStartData,
          )) as IRegions[]
          const newAddressesData = addressesStartData.map(value => {
            return { ...value, id_region: newRegions[0].id }
          })
          if (!addresses.length) {
            const newAddresses = (await AddressesRepos.bulkCreate(
              newAddressesData,
            )) as IAddresses[]
            const newClients = await ClientsRepos.getAll()
            const objectdata = objectsStartData.map((value, index) => {
              return {
                ...value,
                id_region: newRegions[0].id,
                id_address: newAddresses[index].id,
                id_client: newClients[0].id,
              }
            })
            await ObjectsRepos.bulkCreate(objectdata)
          }
        }
      }
    }

    const deleteTypesCompletedWork = false
    if (deleteTypesCompletedWork) {
      console.log('Delete TypesCompletedWork!')
      await TypesCompletedWorkRepos.drop({ cascade: true })
    } else {
      console.log('Check TypesCompletedWork')
      if (typesCompletedWork.length) {
        console.log(
          'Первый запуск таблиц TypesCompletedWork невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Create TypesCompletedWork!')
        await TypesCompletedWorkRepos.bulkCreate(typesCompletedWorkStartData)
      }
    }

    const deleteINC = false
    if (deleteINC) {
      console.log('Delete INC!')
      await IncidentRepos.drop({ cascade: true })
      await IncidentStatusesRepos.drop({ cascade: true })
    } else {
      console.log('Check INC')
      if (incs.length || incStatuses.length) {
        console.log(
          'Первый запуск таблиц INC, INCStatuses невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Create INC')
        await IncidentStatusesRepos.bulkCreate(incStatusesStartData)
      }
    }

    const deleteSLA = false
    if (deleteSLA) {
      console.log('Delete SLA')
      await SLARepos.drop({ cascade: true })
      await OLARepos.drop({ cascade: true })
      await TypesOfWorkRepos.drop({ cascade: true })
    } else {
      console.log('Check SLA')
      if (sla.length || ola.length || typesOfWork.length) {
        console.log(
          'Запуск таблиц SLA, OLA, TypesOfWork невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Create SLA')
        const typesWork = (await TypesOfWorkRepos.bulkCreate(
          typesOfWorkStartData,
        )) as ITypesOfWork[]
        const newSLA = slaStartData.map((item, index) => {
          return {
            ...item,
            id_typeOfWork: index === 5 ? typesWork[4].id : typesWork[index].id,
          }
        })
        await SLARepos.bulkCreate(newSLA)
        await SLARepos.create({
          ...AZStartData[0],
          id_typeOfWork: typesWork[0].id,
        })
        await SLARepos.create({
          ...AZStartData[1],
          id_typeOfWork: typesWork[0].id,
        })
        await SLARepos.create({
          ...AZStartData[2],
          id_typeOfWork: typesWork[0].id,
        })
      }
    }

    const deleteClassifier = false
    if (deleteClassifier) {
      console.log('Delete Classifier')
      await ClassifierEquipmentRepos.drop({ cascade: true })
      await ClassifierModelsRepos.drop({ cascade: true })
      await TypicalMalfunctionsRepos.drop({ cascade: true })
    } else {
      if (equipments.length || models.length || typ_malfunctions.length) {
        console.log(
          'Первый запуск таблиц ClassifierEquipment, ClassifierModels и TypicalMalfunctions невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        const newEquipments = (await ClassifierEquipmentRepos.bulkCreate(
          equipmentsStartData,
        )) as IClassifierEquipment[]
        const newModelsStartData = modelsStartData.map((item, index) => {
          return {
            ...item,
            id_equipment: index < 3 ? newEquipments[0].id : newEquipments[1].id,
          }
        })

        const newModels = (await ClassifierModelsRepos.bulkCreate(
          newModelsStartData,
        )) as IClassifierModels[]

        const newTypicalMalfunctionStartData = typ_malfunctionsStartData.map(
          (item, index) => {
            return {
              ...item,
              id_equipment:
                index < 3 ? newEquipments[0].id : newEquipments[1].id,
            }
          },
        )

        const newTypicalMalfunction =
          (await TypicalMalfunctionsRepos.bulkCreate(
            newTypicalMalfunctionStartData,
          )) as ITypicalMalfunctions[]

        const newThroughModelTypMalfunction = newModels.map((item, index) => {
          const temp = newTypicalMalfunction.map((value, i) => {
            if (index < 3 && i < 3) {
              return {
                id_model: item.id,
                id_typicalMalfunction: value.id,
              }
            }
            if (index >= 3 && i >= 3) {
              return {
                id_model: item.id,
                id_typicalMalfunction: value.id,
              }
            }
            return {
              id_model: null,
              id_typicalMalfunction: null,
            }
          })
          const temp2 = temp.filter(
            item => item.id_model && item.id_typicalMalfunction,
          )
          return temp2
        })

        const newArr = newThroughModelTypMalfunction.reduce((acc, arr) => [
          ...acc,
          ...arr,
        ])
        await ThroughModelTypMalfunctionsRepos.bulkCreate(newArr)
      }
    }

    const deleteRoles = false
    if (deleteRoles) {
      await RolesRepos.drop({ cascade: true })
      await RolesGroupRepos.drop({ cascade: true })
    } else {
      if (roles.length || rolesGroup.length) {
        console.log(
          'Первый запуск таблиц Roles, RolesGroup невозможен! Какая-то из таблиц уже существует!',
        )
      } else {
        console.log('Start create Roles DB')
        const newRolesGroup = (await RolesGroupRepos.bulkCreate(
          rolesGroupStartData,
        )) as RolesGroup[]
        const newRolesData = rolesStartData.map(({ role, nameRole }) => {
          return { role, nameRole, active: true }
        })
        const newRoles = (await RolesRepos.bulkCreate(newRolesData)) as IRoles[]

        const newthroughRoles = rolesStartData
          .map(({ group, role }) => {
            return group?.map(item => {
              const id_rolesGroup = newRolesGroup.find(
                ({ group }) => group === item,
              )?.id
              const id_roles = newRoles.find(item => item.role === role)?.id
              return {
                id_rolesGroup,
                id_roles,
              }
            })
          })
          .flat(1)
          .filter(item => item) as []
        await ThroughModelRolesGroupRepos.bulkCreate(newthroughRoles)
      }
    }

    const del = false
    if (del) {
      console.log('Delete Users & Divisions')
      await DepartmentsRepos.drop({ cascade: true })
      await DivisionsRepos.drop({ cascade: true })
      await UsersRepos.drop({ cascade: true })
      await UserCategoryRepos.drop({ cascade: true })
      return
    }

    if (divisions.length || department.length || users.length) {
      console.log(
        'Первый запуск таблиц невозможен! Какая-то из таблиц уже существует!',
      )
    } else {
      console.log('Create Div, Dep, Users, UserStatusses!')
      const newDivision = (await DivisionsRepos.bulkCreate(
        divisionStartData,
      )) as IDivision[]
      const newDepartmentData = departmentStartData.map(value => {
        return {
          ...value,
          id_division: newDivision.find(
            item => item.division === value.division,
          )?.id,
        }
      })
      const newDepartment = (await DepartmentsRepos.bulkCreate(
        newDepartmentData,
      )) as IDepartment[]
      await UserCategoryRepos.bulkCreate(userCategoryStartData)
      const rolesGroup = (await RolesGroupRepos.findAll({})) as RolesGroup[]
      const newuserStartData = userStartData.map(value => {
        const hashPassword = bcrypt.hashSync(value.password, 7)
        return {
          ...value,
          password: hashPassword,
          active: true,
          theme: 'light',
          id_division: newDivision.find(
            item => item.division === value.division,
          )?.id,
          id_department: newDepartment.find(
            item => item.department === value.department,
          )?.id,
          id_rolesGroup: rolesGroup.find(
            item => item.group === value.rolesGroup,
          )?.id,
        }
      })
      const userData = newuserStartData.map(
        /* eslint-disable @typescript-eslint/no-unused-vars */
        ({ department, division, rolesGroup, ...obj }) => obj,
        /* eslint-enable @typescript-eslint/no-unused-vars */
      )
      await UsersRepos.bulkCreate(userData)
      console.log('Create Div, Dep, Users, UserStatusses completed!')
    }

    if (!system.length) {
      await SystemRepos.bulkCreate(systemStartData)
    }
  } catch (error) {
    console.error('Unable to connect to the database: ', error)
  }
}
