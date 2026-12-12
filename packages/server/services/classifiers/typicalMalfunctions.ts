import { Order } from 'sequelize'
import {
  ClassifierEquipment,
  ClassifierEquipmentRepos,
  ClassifierModels,
  ThroughModelTypMalfunctionsRepos,
  TypicalMalfunctions,
  TypicalMalfunctionsRepos,
} from 'db'
import type { Request, Response } from 'express'

const includesEquipment = [
  {
    model: ClassifierModels,
    attributes: ['id', 'model', 'id_equipment', 'active'],
    where: { active: true },
    required: false,
    include: [
      {
        model: TypicalMalfunctions,
        attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
        where: { active: true },
        required: false,
      },
    ],
  },
  {
    model: TypicalMalfunctions,
    attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
    where: { active: true },
    required: false,
  },
]

const includesTypMalnuction = [
  {
    model: ClassifierModels,
    attributes: ['id', 'model'],
    where: { active: true },
    required: false,
  },
  {
    model: ClassifierEquipment,
    attributes: ['id', 'equipment'],
    where: { active: true },
    required: true,
  },
]
const order = [
  ['equipment', 'ASC'],
  [ClassifierModels, 'model', 'ASC'],
  [TypicalMalfunctions, 'typicalMalfunction', 'ASC'],
] as Order
const orderTypicalMalfunction = [['typicalMalfunction', 'ASC']] as Order

export class typicalMalfunctionsService {
  newTypicalMalfunction = async (_req: Request, res: Response) => {
    const { selectedModels, ...data } = _req.body
    try {
      const typMalfunction = await TypicalMalfunctionsRepos.create({
        ...data,
        active: true,
      })
      if (selectedModels && selectedModels.length) {
        const newThroughModelTypMalfunctions = selectedModels.map(
          (item: string) => {
            return {
              id_typicalMalfunction: typMalfunction.id,
              id_model: item,
            }
          },
        )
        await ThroughModelTypMalfunctionsRepos.bulkCreate(
          newThroughModelTypMalfunctions,
        )
      }
      const equipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(equipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllTypicalMalfunctions = (_req: Request, res: Response) => {
    TypicalMalfunctionsRepos.findAll({ order: orderTypicalMalfunction })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getTypicalMalfunctions = (_req: Request, res: Response) => {
    TypicalMalfunctionsRepos.findAll({
      where: { active: true },
      include: includesTypMalnuction,
      order: orderTypicalMalfunction,
    })
      .then(typicalMalfunctions => {
        res.status(200).json(typicalMalfunctions)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  getTypicalMalfunctionsById = (_req: Request, res: Response) => {
    const { id_equipment } = _req.body
    TypicalMalfunctionsRepos.findAll({
      where: { active: true, id_equipment },
      order: orderTypicalMalfunction,
    })
      .then(typicalMalfunctions => {
        res.status(200).json(typicalMalfunctions)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteTypicalMalfunction = async (_req: Request, res: Response) => {
    const { selectedtypicalMalfunctions } = _req.body
    try {
      await TypicalMalfunctionsRepos.update(selectedtypicalMalfunctions, {
        active: false,
      })
      const equipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(equipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteTypicalMalfunction = async (_req: Request, res: Response) => {
    const { selectedtypicalMalfunctions } = _req.body
    try {
      await TypicalMalfunctionsRepos.destroy({
        where: { id: selectedtypicalMalfunctions },
      })
      const typicalMalfunctions = await TypicalMalfunctionsRepos.findAll({})
      res.status(200).json(typicalMalfunctions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullTypicalMalfunctionFromArchive = async (_req: Request, res: Response) => {
    const { selectedTypicalMalfunctions } = _req.body
    try {
      await TypicalMalfunctionsRepos.update(selectedTypicalMalfunctions, {
        active: true,
      })
      const typicalMalfunctions = await TypicalMalfunctionsRepos.findAll({
        where: { active: true },
        order: orderTypicalMalfunction,
      })
      res.status(200).json(typicalMalfunctions)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeTypicalMalfunction = async (_req: Request, res: Response) => {
    const { typicalMalfunction, id } = _req.body
    try {
      await TypicalMalfunctionsRepos.update(id, {
        typicalMalfunction,
      })
      const equipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(equipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
