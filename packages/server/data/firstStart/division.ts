export const divisionStartData = [
  {
    division: 'Administration',
    divisionName: 'Администрация',
    active: true,
  },
  {
    division: 'ServiceDepartment',
    divisionName: 'Отдел сервисного обслуживания',
    active: true,
  },
  {
    division: 'DPFA',
    divisionName: 'Отдел производственно финансового учета',
    active: true,
  },
]

export const departmentStartData = [
  {
    department: 'Administration',
    departmentName: 'Администрация',
    division: 'Administration',
    id_division: '',
    active: true,
  },
  {
    department: 'AccountingDepartment',
    departmentName: 'Бухгалтерия',
    division: 'Administration',
    active: true,
  },
  {
    department: 'AdministrationCCA',
    departmentName: 'Администрация отдела ОСО',
    division: 'ServiceDepartment',
    id_division: '',
    active: true,
  },
  {
    department: 'Dispatcher',
    departmentName: 'Диспетчерская',
    division: 'ServiceDepartment',
    id_division: '',
    active: true,
  },
  {
    department: 'FieldEngineers',
    departmentName: 'Выездные инженеры',
    division: 'ServiceDepartment',
    id_division: '',
    active: true,
  },
  {
    department: 'Warehouse',
    departmentName: 'Склад',
    division: 'DPFA',
    id_division: '',
    active: true,
  },
  {
    department: 'Perekrestok',
    departmentName: 'Перекресток',
    division: 'Client',
    id_division: '',
    active: true,
  },
]
