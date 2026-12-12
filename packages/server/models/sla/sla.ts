import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface ISLA {
  id: string
  sla: string
  days: number
  time: string
  timeStart: string
  timeEnd: string
  active: boolean
  id_typeOfWork?: string
}

export interface SLA {
  id: string
  sla: string
  days: number
  time: string
  timeStart: string
  timeEnd: string
  active: boolean
}

export const sla: ModelAttributes<Model, SLA> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  sla: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  days: {
    type: DataType.INTEGER,
    allowNull: false,
  },
  time: {
    type: DataType.TIME,
    allowNull: false,
  },
  timeStart: {
    type: DataType.TIME,
    allowNull: false,
  },
  timeEnd: {
    type: DataType.TIME,
    allowNull: false,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}
