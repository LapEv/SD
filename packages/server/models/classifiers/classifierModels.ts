import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface IClassifierModels {
  id: string
  model: string
  active: boolean
}

export interface ClassifierModels {
  id: string
  model: string
  active: boolean
}

export const classifierModels: ModelAttributes<Model, ClassifierModels> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  model: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}

export interface IThroughModelTypMalfunctions {
  id: string
  id_model: string
  id_typicalMalfunction: string
}

export const throughModelTypMalfunctions: ModelAttributes<
  Model,
  IThroughModelTypMalfunctions
> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  id_model: {
    type: DataType.STRING,
    allowNull: false,
  },
  id_typicalMalfunction: {
    type: DataType.STRING,
    allowNull: false,
  },
}
