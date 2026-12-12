import type { Request, Response } from 'express'
import { RegionsRepos } from 'db'

export class regionsService {
  newRegion = async (_req: Request, res: Response) => {
    try {
      await RegionsRepos.create({ ..._req.body, active: true })
      const regions = await RegionsRepos.findAll({})
      res.status(200).json(regions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllRegions = (_req: Request, res: Response) => {
    RegionsRepos.findAll({})
      .then(regions => res.status(200).json(regions))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getRegions = (_req: Request, res: Response) => {
    RegionsRepos.findAll({
      where: { active: true },
    })
      .then(regions => {
        res.status(200).json(regions)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteRegion = async (_req: Request, res: Response) => {
    const { selectedRegions } = _req.body
    try {
      await RegionsRepos.update(selectedRegions, {
        active: false,
      })
      const regions = await RegionsRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(regions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteRegion = async (_req: Request, res: Response) => {
    const { selectedRegions } = _req.body
    try {
      await RegionsRepos.destroy({
        where: { id: selectedRegions },
      })
      const regions = await RegionsRepos.findAll({})
      res.status(200).json(regions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullRegionFromArchive = async (_req: Request, res: Response) => {
    const { selectedRegions } = _req.body
    try {
      await RegionsRepos.update(selectedRegions, {
        active: true,
      })
      const users = await RegionsRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(users)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeRegion = async (_req: Request, res: Response) => {
    const { region, id } = _req.body
    try {
      await RegionsRepos.update(id, {
        region,
      })
      const regions = await RegionsRepos.findAll({})
      res.status(200).json(regions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
