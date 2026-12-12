import type { Request, Response } from 'express'
import { Order } from 'sequelize'
import { IncidentLogsRepos, Users } from 'db'

export class incidentLogsService {
  incLogs = [
    {
      model: Users,
      required: true,
      attributes: [
        'id',
        'username',
        'firstName',
        'lastName',
        'middleName',
        'shortName',
        'active',
      ],
    },
  ]
  getAllINCLogs = (_req: Request, res: Response) => {
    IncidentLogsRepos.findAll({
      include: this.incLogs,
      order: [['time', 'desc']] as Order,
    })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getINCLogs = (_req: Request, res: Response) => {
    IncidentLogsRepos.findAll({
      where: { active: true },
      order: [['time', 'desc']] as Order,
      include: this.incLogs,
    })
      .then(logs => {
        res.status(200).json(logs)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
}
