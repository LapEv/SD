import type { Request, Response } from 'express'
import { RolesRepos, ThroughModelRolesGroupRepos } from 'db'

export class rolesService {
  newRole = async (_req: Request, res: Response) => {
    const { role, nameRole, selectedRolesGroups } = _req.body
    try {
      const newRole = await RolesRepos.create({ role, nameRole, active: true })
      const newthroughRolesGroup = selectedRolesGroups.map((item: string) => {
        return {
          id_roles: newRole.id,
          id_rolesGroup: item,
        }
      })
      await ThroughModelRolesGroupRepos.bulkCreate(newthroughRolesGroup)
      const roles = await RolesRepos.findAll({ where: { active: true } })
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getRoles = (_req: Request, res: Response) => {
    RolesRepos.findAll({ where: { active: true } })
      .then(roles => res.status(200).json(roles))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  deleteRoles = async (_req: Request, res: Response) => {
    const { selectedRoles } = _req.body
    try {
      await RolesRepos.update(selectedRoles, {
        active: false,
      })
      const roles = await RolesRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteRole = async (_req: Request, res: Response) => {
    const { selectedRoles } = _req.body
    try {
      await RolesRepos.destroy({
        where: { id: selectedRoles },
      })
      await ThroughModelRolesGroupRepos.destroy({
        where: { id_roles: selectedRoles },
      })
      const roles = await RolesRepos.findAll({})
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullRoleFromArchive = async (_req: Request, res: Response) => {
    const { selectedRoles } = _req.body
    try {
      await RolesRepos.update(selectedRoles, {
        active: true,
      })
      const roles = await RolesRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllRoles = async (_req: Request, res: Response) => {
    try {
      const roles = await RolesRepos.findAll({})
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeNameRole = async (_req: Request, res: Response) => {
    const { id, role, nameRole } = _req.body
    try {
      await RolesRepos.update(id, {
        role,
        nameRole,
      })
      const roles = await RolesRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
