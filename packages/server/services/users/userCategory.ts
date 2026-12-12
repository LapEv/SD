import type { Request, Response } from 'express'
import { UserCategoryRepos } from 'db'

export class userCategoryService {
  setNewUserStatus = async (_req: Request, res: Response) => {
    const { status, statusName } = _req.body
    try {
      await UserCategoryRepos.create({
        status,
        statusName,
      })
      const userStatus = await UserCategoryRepos.findAll({})
      res.status(200).json(userStatus)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getUserStatus = (_req: Request, res: Response) => {
    UserCategoryRepos.findAll({})
      .then(userStatus => res.status(200).json(userStatus))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  deleteUserStatus = async (_req: Request, res: Response) => {
    const { data } = _req.body
    try {
      await UserCategoryRepos.update(data, {
        active: false,
      })
      const userStatus = await UserCategoryRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(userStatus)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteUserStatus = async (_req: Request, res: Response) => {
    const { data } = _req.body
    try {
      await UserCategoryRepos.destroy({
        where: { id: data },
      })
      const userStatus = await UserCategoryRepos.findAll({})
      res.status(200).json(userStatus)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
