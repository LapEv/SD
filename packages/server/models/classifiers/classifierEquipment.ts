import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface IClassifierEquipment {
  id: string
  equipment: string
  active: boolean
}

export interface ClassifierEquipment {
  id: string
  equipment: string
  active: boolean
}

export const classifierEquipment: ModelAttributes<Model, ClassifierEquipment> =
  {
    id: {
      type: DataType.STRING,
      defaultValue: DataType.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    equipment: {
      type: DataType.STRING,
      allowNull: false,
      unique: true,
    },
    active: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
  }
