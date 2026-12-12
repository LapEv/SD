import type { Request, Response } from 'express'
import { IncidentStatusesRepos } from 'db'
import {
  ChangeINCStateStatuses,
  IIncindentStatuses,
} from 'models/incidents/incindentStatuses'

export class incindentStatusesService {
  newIncidentStatuses = async (_req: Request, res: Response) => {
    try {
      const incStatuses = (await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })) as IIncindentStatuses[]
      const id = incStatuses.slice(-1)[0].id
      await IncidentStatusesRepos.update(id, {
        stateNumber: incStatuses.length + 1,
      })
      await IncidentStatusesRepos.create({ ..._req.body, active: true })
      const incStatusesFull = await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatusesFull)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllIncidentStatuses = (_req: Request, res: Response) => {
    IncidentStatusesRepos.findAll({ order: [['stateNumber', 'ASC']] })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getIncidentStatuses = (_req: Request, res: Response) => {
    IncidentStatusesRepos.findAll({
      where: { active: true },
      order: [['stateNumber', 'ASC']],
    })
      .then(incStatuses => {
        res.status(200).json(incStatuses)
      })
      .catch(err => res.status(500).json({ error: ['db error:', err] }))
  }
  deleteIncidentStatuses = async (_req: Request, res: Response) => {
    const { selectedINCStatuses } = _req.body
    try {
      await IncidentStatusesRepos.update(selectedINCStatuses, {
        active: false,
      })
      const incStatuses = await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatuses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteIncidentStatuses = async (_req: Request, res: Response) => {
    const { selectedINCStatuses } = _req.body
    try {
      await IncidentStatusesRepos.destroy({
        where: { id: selectedINCStatuses },
      })
      const incStatuses = await IncidentStatusesRepos.findAll({
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatuses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullIncidentStatusesFromArchive = async (_req: Request, res: Response) => {
    const { selectedINCStatuses } = _req.body
    try {
      await IncidentStatusesRepos.update(selectedINCStatuses, {
        active: true,
      })
      const incStatuses = await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatuses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeIncidentStatuses = async (_req: Request, res: Response) => {
    const { statusINC, id } = _req.body
    try {
      await IncidentStatusesRepos.update(id, { statusINC })
      const incStatuses = await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatuses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeStateIncidentStatuses = async (_req: Request, res: Response) => {
    try {
      const data = _req.body as ChangeINCStateStatuses[]
      await Promise.all(
        data.map(async ({ id, stateNumber }) => {
          await IncidentStatusesRepos.update(id, {
            stateNumber: stateNumber + 100,
          })
        }),
      )
      await Promise.all(
        data.map(async ({ id, stateNumber }) => {
          await IncidentStatusesRepos.update(id, {
            stateNumber,
          })
        }),
      )
      const incStatuses = await IncidentStatusesRepos.findAll({
        where: { active: true },
        order: [['stateNumber', 'ASC']],
      })
      res.status(200).json(incStatuses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
