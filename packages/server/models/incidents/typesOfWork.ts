import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface ITypesOfWork {
  id: string
  typeOfWork: string
  active: boolean
}

export interface TypesOfWork {
  id: string
  typeOfWork: string
  active: boolean
}

export const typesOfWork: ModelAttributes<Model, TypesOfWork> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  typeOfWork: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}
