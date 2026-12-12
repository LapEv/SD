import type { Request, Response } from 'express'
import { RolesGroupRepos, Roles, ThroughModelRolesGroupRepos } from 'db'
import { RolesGroup } from 'models/index.models'

const include = [
  {
    model: Roles,
    required: false,
    attributes: ['id', 'role', 'nameRole', 'active'],
  },
]

const attributes = ['id', 'group', 'groupName', 'active']

export class rolesGroupService {
  newRolesGroup = async (_req: Request, res: Response) => {
    const { group, groupName, selectedRoles } = _req.body
    try {
      const newRoleGroup = await RolesGroupRepos.create({
        group,
        groupName,
        active: true,
      })
      const newthroughRolesGroup = selectedRoles.map((item: string) => {
        return {
          id_roles: item,
          id_rolesGroup: newRoleGroup.id,
        }
      })
      await ThroughModelRolesGroupRepos.bulkCreate(newthroughRolesGroup)
      const rolesGroup = await RolesGroupRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getRolesGroup = (_req: Request, res: Response) => {
    RolesGroupRepos.findAll({ where: { active: true }, include, attributes })
      .then(rolesGroup => res.status(200).json(rolesGroup))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getAllRolesGroup = (_req: Request, res: Response) => {
    RolesGroupRepos.findAll({ include, attributes })
      .then(rolesGroup => res.status(200).json(rolesGroup))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getRolesGroupNotRoles = (_req: Request, res: Response) => {
    RolesGroupRepos.findAll({ where: { active: true }, attributes })
      .then(rolesGroup => res.status(200).json(rolesGroup))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getAllRolesGroupNotRoles = (_req: Request, res: Response) => {
    RolesGroupRepos.findAll({ attributes })
      .then(rolesGroup => res.status(200).json(rolesGroup))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getRolesGroupByID = (_req: Request, res: Response) => {
    const { id } = _req.body
    RolesGroupRepos.findAll({
      where: { active: true, id },
      include,
      attributes,
    })
      .then(rolesGroup => {
        res.status(200).json(rolesGroup)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteRolesGroup = async (_req: Request, res: Response) => {
    const { selectedRolesGroup } = _req.body
    try {
      await RolesGroupRepos.update(selectedRolesGroup, {
        active: false,
      })
      const rolesGroup = await RolesGroupRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteRolesGroup = async (_req: Request, res: Response) => {
    const { selectedRolesGroup } = _req.body
    try {
      const checkRolesGroup = (await RolesGroupRepos.findOne({
        where: { id: selectedRolesGroup },
      })) as RolesGroup
      if (
        checkRolesGroup.group === 'SUPERADMIN' ||
        checkRolesGroup.group === 'ADMIN'
      ) {
        return res
          .status(400)
          .json({ message: 'Нельзя удалить админские роли!!!' })
      }
      await RolesGroupRepos.destroy({
        where: { id: selectedRolesGroup },
      })
      await ThroughModelRolesGroupRepos.destroy({
        where: { id_rolesGroup: selectedRolesGroup },
      })
      const rolesGroup = await RolesGroupRepos.findAll({})
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullRolesGroupFromArchive = async (_req: Request, res: Response) => {
    const { selectedRolesGroup } = _req.body
    try {
      await RolesGroupRepos.update(selectedRolesGroup, {
        active: true,
      })
      const roles = await RolesGroupRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(roles)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeRolesGroup = async (_req: Request, res: Response) => {
    const { selectedRoles, activeRolesGroup } = _req.body
    try {
      await ThroughModelRolesGroupRepos.deleteByCustomId({
        id_rolesGroup: activeRolesGroup,
      })
      const newThroughContractRolesGroup = selectedRoles.map((item: string) => {
        return {
          id_rolesGroup: activeRolesGroup,
          id_roles: item,
        }
      })
      await ThroughModelRolesGroupRepos.bulkCreate(newThroughContractRolesGroup)
      const rolesGroup = await RolesGroupRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeNameRolesGroup = async (_req: Request, res: Response) => {
    const { id, group, groupName } = _req.body
    try {
      await RolesGroupRepos.update(id, {
        group,
        groupName,
      })
      const rolesGroup = await RolesGroupRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
