import type { ModelAttributes } from 'sequelize'
import { DataType, Model } from 'sequelize-typescript'

export interface IIncindentStatuses {
  id: string
  statusINC: string
  stateNumber: number
  modal: string
  active: boolean
}

export interface ChangeINCStateStatuses {
  id: string
  stateNumber: number
}

export const incindentStatuses: ModelAttributes<Model, IIncindentStatuses> = {
  id: {
    type: DataType.STRING,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  statusINC: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  stateNumber: {
    type: DataType.INTEGER,
    allowNull: false,
    unique: true,
  },
  modal: {
    type: DataType.STRING,
    allowNull: true,
    unique: true,
  },
  active: {
    type: DataType.BOOLEAN,
    allowNull: false,
  },
}
