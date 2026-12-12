import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface IIncidentLogs {
  id: string
  time: string
  log: string
}

export interface IncidentLogs {
  id: string
  time: string
  log: string
  isSystem: boolean
  createdAt: string
  updatedAt: string
}

export const incidentLogs: ModelAttributes<Model, IncidentLogs> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  time: {
    type: 'timestamp without time zone',
    allowNull: false,
  },
  log: {
    type: DataType.STRING(1024),
    allowNull: false,
  },
  isSystem: {
    type: DataType.BOOLEAN,
    allowNull: true,
  },
  createdAt: {
    type: 'timestamp without time zone',
    allowNull: false,
  },
  updatedAt: {
    type: 'timestamp without time zone',
    allowNull: false,
  },
}
