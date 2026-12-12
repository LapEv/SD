import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'
import { IRoles } from './roles'

export interface IRolesGroup {
  id: string
  group: string
  groupName: string
  active: boolean
  Roles: IRoles[]
}

export interface RolesGroup {
  id: string
  group: string
  groupName: string
  active: boolean
}

export const rolesGroup: ModelAttributes<Model, RolesGroup> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  group: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  groupName: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}
