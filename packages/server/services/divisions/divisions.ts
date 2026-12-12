import type { Request, Response } from 'express'
import { Departments, DivisionsRepos, Users } from 'db'
import { Order } from 'sequelize'

const include = [
  {
    model: Departments,
    attributes: ['id', 'department', 'departmentName'],
    where: { active: true },
    required: false,
    include: [
      {
        model: Users,
        required: false,
        where: { active: true },
        attributes: [
          'id',
          'lastName',
          'firstName',
          'middleName',
          'post',
          'email',
          'phone',
          'username',
          'status',
          'id_avatarFiles',
          'shortName',
        ],
      },
    ],
  },
]

const order = [
  ['divisionName', 'ASC'],
  [{ model: Departments }, 'departmentName', 'ASC'],
  [{ model: Departments }, { model: Users }, 'shortName', 'ASC'],
] as Order
const attributes = ['id', 'division', 'divisionName', 'active']

export class divisionService {
  newDivision = async (_req: Request, res: Response) => {
    const { division, divisionName } = _req.body
    try {
      await DivisionsRepos.create({
        division,
        divisionName,
        active: true,
      })
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        order,
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getDivisions = (_req: Request, res: Response) => {
    DivisionsRepos.findAll({
      where: { active: true },
      order,
      include,
      attributes,
    })
      .then(divisions => res.status(200).json(divisions))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getDivisionsData = async () => {
    try {
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        order,
        include,
        attributes,
      })
      return divisions
    } catch (err) {
      return { error: ['db error', err as Error] }
    }
  }
  getAllDivisions = (_req: Request, res: Response) => {
    DivisionsRepos.findAll({
      order,
      include,
      attributes,
    })
      .then(divisions => res.status(200).json(divisions))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  deleteDivision = async (_req: Request, res: Response) => {
    const { selectedDivisions } = _req.body
    try {
      await DivisionsRepos.update(selectedDivisions, {
        active: false,
      })
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        order,
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullDivisionFromArchive = async (_req: Request, res: Response) => {
    const { selectedDivisions } = _req.body
    try {
      await DivisionsRepos.update(selectedDivisions, {
        active: true,
      })
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteDivision = async (_req: Request, res: Response) => {
    const { selectedDivisions } = _req.body
    try {
      await DivisionsRepos.destroy({
        where: { id: selectedDivisions },
      })
      const divisions = await DivisionsRepos.findAll({
        order,
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  updateDivision = async (_req: Request, res: Response) => {
    const { selectedDivisions } = _req.body
    try {
      await DivisionsRepos.update(selectedDivisions, {
        active: false,
      })
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        order,
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeNameDivision = async (_req: Request, res: Response) => {
    const { id, division, divisionName } = _req.body
    try {
      await DivisionsRepos.update(id, {
        division,
        divisionName,
      })
      const divisions = await DivisionsRepos.findAll({
        where: { active: true },
        order,
        include,
        attributes,
      })
      res.status(200).json(divisions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
