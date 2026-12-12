import type { Request, Response } from 'express'
import { TypesCompletedWorkRepos } from 'db'

export class typesCompletedWorkService {
  newTypeCompletedWork = async (_req: Request, res: Response) => {
    try {
      await TypesCompletedWorkRepos.create({ ..._req.body, active: true })
      const typesCompletedWork = await TypesCompletedWorkRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(typesCompletedWork)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllTypesCompletedWork = (_req: Request, res: Response) => {
    TypesCompletedWorkRepos.findAll({})
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getTypesCompletedWork = (_req: Request, res: Response) => {
    TypesCompletedWorkRepos.findAll({
      where: { active: true },
    })
      .then(typesCompletedWork => {
        res.status(200).json(typesCompletedWork)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteTypesCompletedWork = async (_req: Request, res: Response) => {
    const { selectedTypeCompletedWork } = _req.body
    try {
      await TypesCompletedWorkRepos.update(selectedTypeCompletedWork, {
        active: false,
      })
      const typesCompletedWork = await TypesCompletedWorkRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(typesCompletedWork)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteTypesCompletedWork = async (_req: Request, res: Response) => {
    const { selectedTypeCompletedWork } = _req.body
    try {
      await TypesCompletedWorkRepos.destroy({
        where: { id: selectedTypeCompletedWork },
      })
      const typesCompletedWork = await TypesCompletedWorkRepos.findAll({})
      res.status(200).json(typesCompletedWork)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullTypesCompletedWorkFromArchive = async (_req: Request, res: Response) => {
    const { selectedTypeCompletedWork } = _req.body
    try {
      await TypesCompletedWorkRepos.update(selectedTypeCompletedWork, {
        active: true,
      })
      const typesCompletedWork = await TypesCompletedWorkRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(typesCompletedWork)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeTypesCompletedWork = async (_req: Request, res: Response) => {
    const { typeCompletedWork, id } = _req.body
    try {
      await TypesCompletedWorkRepos.update(id, { typeCompletedWork })
      const typesCompletedWork = await TypesCompletedWorkRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(typesCompletedWork)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
