import { Order } from 'sequelize'
import {
  ClassifierEquipmentRepos,
  ClassifierModels,
  TypicalMalfunctions,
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

const includesAllEquipment = [
  {
    model: ClassifierModels,
    attributes: ['id', 'model', 'id_equipment', 'active'],
    required: false,
    include: [
      {
        model: TypicalMalfunctions,
        attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
        required: false,
      },
    ],
  },
  {
    model: TypicalMalfunctions,
    attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
    required: false,
  },
]

const order = [
  ['equipment', 'ASC'],
  [ClassifierModels, 'model', 'ASC'],
  [TypicalMalfunctions, 'typicalMalfunction', 'ASC'],
] as Order

export class classifierEquipmentsService {
  newClassifierEquipment = async (_req: Request, res: Response) => {
    try {
      await ClassifierEquipmentRepos.create({ ..._req.body, active: true })
      const classifierEquipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllClassifierEquipments = (_req: Request, res: Response) => {
    ClassifierEquipmentRepos.findAll({
      include: includesAllEquipment,
      order,
    })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getClassifierEquipments = (_req: Request, res: Response) => {
    ClassifierEquipmentRepos.findAll({
      where: { active: true },
      include: includesEquipment,
      order,
    })
      .then(classifierEquipments => {
        res.status(200).json(classifierEquipments)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteClassifierEquipment = async (_req: Request, res: Response) => {
    const { selectedClassifierEquipments } = _req.body
    try {
      await ClassifierEquipmentRepos.update(selectedClassifierEquipments, {
        active: false,
      })
      const classifierEquipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteClassifierEquipment = async (_req: Request, res: Response) => {
    const { selectedClassifierEquipments } = _req.body
    try {
      await ClassifierEquipmentRepos.destroy({
        where: { id: selectedClassifierEquipments },
      })
      const classifierEquipments = await ClassifierEquipmentRepos.findAll({
        where: {
          include: includesEquipment,
          order,
        },
      })
      res.status(200).json(classifierEquipments[1])
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullClassifierEquipmentFromArchive = async (_req: Request, res: Response) => {
    const { selectedClassifierEquipments } = _req.body
    try {
      await ClassifierEquipmentRepos.update(selectedClassifierEquipments, {
        active: true,
      })
      const classifierEquipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeClassifierEquipment = async (_req: Request, res: Response) => {
    const { equipment, id } = _req.body
    try {
      await ClassifierEquipmentRepos.update(id, { equipment })
      const classifierEquipments = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipments)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
