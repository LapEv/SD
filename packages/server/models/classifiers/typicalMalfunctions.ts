import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface ITypicalMalfunctions {
  id: string
  typicalMalfunction: string
  active: boolean
}

export interface TypicalMalfunctions {
  id: string
  typicalMalfunction: string
  active: boolean
}

export const typicalMalfunctions: ModelAttributes<Model, TypicalMalfunctions> =
  {
    id: {
      type: DataType.STRING,
      defaultValue: DataType.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    typicalMalfunction: {
      type: DataType.STRING,
      allowNull: false,
      unique: true,
    },
    active: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
  }
