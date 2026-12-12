import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface ITypesCompletedWork {
  id: string
  typeCompletedWork: string
  active: boolean
}

export interface TypesCompletedWork {
  id: string
  typeCompletedWork: string
  active: boolean
}

export const typesCompletedWork: ModelAttributes<Model, TypesCompletedWork> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  typeCompletedWork: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}
