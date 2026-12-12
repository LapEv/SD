import { Order } from 'sequelize'
import {
  ClassifierEquipment,
  ClassifierEquipmentRepos,
  ClassifierModels,
  ClassifierModelsRepos,
  ThroughModelTypMalfunctionsRepos,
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

const includesModel = [
  {
    model: TypicalMalfunctions,
    attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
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

const includesAllModel = [
  {
    model: TypicalMalfunctions,
    attributes: ['id', 'typicalMalfunction', 'id_equipment', 'active'],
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

const orderModel = [
  ['model', 'ASC'],
  [TypicalMalfunctions, 'typicalMalfunction', 'ASC'],
] as Order

export class classifierModelsService {
  newClassifierModel = async (_req: Request, res: Response) => {
    const { id_equipment, model, selectedTypicalMalfunctions } = _req.body
    try {
      const newModel = await ClassifierModelsRepos.create({
        id_equipment,
        model,
        active: true,
      })
      if (selectedTypicalMalfunctions && selectedTypicalMalfunctions.length) {
        const newThroughModelTypicalMalfunction =
          selectedTypicalMalfunctions.map((item: string) => {
            return {
              id_model: newModel.id,
              id_typicalMalfunction: item,
            }
          })
        await ThroughModelTypMalfunctionsRepos.bulkCreate(
          newThroughModelTypicalMalfunction,
        )
      }
      const classifierEquipment = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipment)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAllClassifierModels = (_req: Request, res: Response) => {
    ClassifierModelsRepos.findAll({
      include: includesAllModel,
      order: orderModel,
    })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getClassifierModels = (_req: Request, res: Response) => {
    ClassifierModelsRepos.findAll({
      where: { active: true },
      include: includesModel,
      order: orderModel,
    })
      .then(classifierModels => {
        res.status(200).json(classifierModels)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  getClassifierModelsById = (_req: Request, res: Response) => {
    const { id_equipment } = _req.body
    ClassifierModelsRepos.findAll({
      where: { active: true, id_equipment },
      include: includesModel,
      order: orderModel,
    })
      .then(classifierModels => {
        res.status(200).json(classifierModels)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteClassifierModel = async (_req: Request, res: Response) => {
    const { selectedClassifierModels } = _req.body
    try {
      await ClassifierModelsRepos.update(selectedClassifierModels, {
        active: false,
      })
      const classifierEquipment = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipment)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteClassifierModel = async (_req: Request, res: Response) => {
    const { selectedСlassifierModels } = _req.body
    try {
      await ClassifierModelsRepos.destroy({
        where: { id: selectedСlassifierModels },
      })
      const classifierModels = await ClassifierModelsRepos.findAll({
        where: { active: true },
        include: includesModel,
        order: orderModel,
      })
      res.status(200).json(classifierModels)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullClassifierModelFromArchive = async (_req: Request, res: Response) => {
    const { selectedClassifierModels } = _req.body
    try {
      await ClassifierModelsRepos.update(selectedClassifierModels, {
        active: true,
      })
      const classifierModels = await ClassifierModelsRepos.findAll({
        where: { active: true },
        include: includesModel,
        order: orderModel,
      })
      res.status(200).json(classifierModels)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeClassifierModel = async (_req: Request, res: Response) => {
    const { model, id, selectedTypicalMalfunctions } = _req.body
    try {
      await ClassifierModelsRepos.update(id, { model })

      if (selectedTypicalMalfunctions && selectedTypicalMalfunctions.length) {
        await ThroughModelTypMalfunctionsRepos.deleteByCustomId({
          id_model: id,
        })
        const newThroughModelTypicalMalfunction =
          selectedTypicalMalfunctions.map((item: string) => {
            return {
              id_model: id,
              id_typicalMalfunction: item,
            }
          })
        await ThroughModelTypMalfunctionsRepos.bulkCreate(
          newThroughModelTypicalMalfunction,
        )
      }
      const classifierEquipment = await ClassifierEquipmentRepos.findAll({
        where: { active: true },
        include: includesEquipment,
        order,
      })
      res.status(200).json(classifierEquipment)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
