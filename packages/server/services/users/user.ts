import type { Request, Response } from 'express'
import { Result, validationResult } from 'express-validator'
import bcrypt from 'bcryptjs'
import { Op } from 'sequelize'
import { divisionService, incidentService } from 'services/index.services'
import { IClients, IDepartment, IUser } from 'models/index.models'
import { generateAccessToken } from 'utils/generateAccessToken'
import { auth } from 'data/auth'
import {
  ClientsRepos,
  Departments,
  DepartmentsRepos,
  Divisions,
  Files,
  Roles,
  RolesGroup,
  UsersRepos,
} from 'db'

export const include = [
  {
    model: Divisions,
    required: true,
    attributes: ['id', 'division', 'divisionName', 'active'],
  },
  {
    model: Departments,
    required: true,
    attributes: ['id', 'department', 'departmentName', 'active'],
  },
  {
    model: RolesGroup,
    required: true,
    attributes: ['id', 'group', 'groupName', 'active'],
    include: [
      {
        model: Roles,
        required: false,
        attributes: ['id', 'role', 'nameRole', 'active'],
      },
    ],
  },
  {
    model: Files,
    required: false,
    attributes: ['id', 'name', 'path', 'size', 'mimetype'],
  },
]

export class userService {
  setUser = async (_req: Request, res: Response) => {
    const id = _req.body.id ?? 0
    const { password, firstName, lastName, middleName } = _req.body
    const shortName = `${lastName} ${firstName.slice(0, 1)}.${middleName.slice(
      0,
      1,
    )}.`
    const hashPassword = bcrypt.hashSync(password, 7)
    const newUser = {
      ..._req.body,
      shortName,
      firstName,
      lastName,
      middleName,
      password: hashPassword,
      active: true,
      theme: 'light',
    }

    try {
      if (id === 0) {
        await UsersRepos.create(newUser)
        res.status(200).json(newUser)
      } else {
        await UsersRepos.update(id, { ...newUser })
        res.status(200).json(newUser)
      }
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  newUser = async (_req: Request, res: Response) => {
    const id = _req.body.id ?? 0
    const { password, firstName, lastName, middleName } = _req.body
    const shortName = `${lastName} ${firstName.slice(0, 1)}.${middleName.slice(
      0,
      1,
    )}.`
    const hashPassword = bcrypt.hashSync(password, 7)
    const newUser = {
      ..._req.body,
      shortName,
      firstName,
      lastName,
      middleName,
      password: hashPassword,
      active: true,
      theme: 'light',
    }
    try {
      if (id === 0) {
        await UsersRepos.create(newUser)
        const service = new divisionService()
        const newDivisionData = await service.getDivisionsData()
        res.status(200).json(newDivisionData)
      } else {
        await UsersRepos.update(id, { ...newUser })
        const service = new divisionService()
        const newDivisionData = await service.getDivisionsData()
        res.status(200).json(newDivisionData)
      }
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }

  login = async (_req: Request, res: Response) => {
    try {
      const { username, password } = _req.body

      const client = (await ClientsRepos.findOne({
        where: { login: username },
      })) as IClients

      if (client) {
        const validPassword = bcrypt.compareSync(password, client?.password)
        if (!validPassword) {
          return res
            .status(400)
            .json({ message: auth.notification.invalidPassword })
        }
        const token = generateAccessToken(client.id, 'Client', client.client)
        return res.json({
          token,
          user: { id: client.id, status: 'client', shortName: client.client },
        })
      }

      const user = (await UsersRepos.findOne({
        where: { username: username },
        include,
      })) as IUser

      if (!user) {
        return res.status(400).json({ message: auth.notification.userNotFound })
      }
      const validPassword = bcrypt.compareSync(password, user?.password)
      if (!validPassword) {
        return res
          .status(400)
          .json({ message: auth.notification.invalidPassword })
      }
      const token = generateAccessToken(
        user.id,
        user.RolesGroup.group,
        user.username,
      )
      if (
        user &&
        (user.RolesGroup.group === 'ADMIN' ||
          user.RolesGroup.group === 'SUPERADMIN' ||
          user.RolesGroup.group === 'Dispatcher')
      ) {
        const service = new incidentService()
        const filterData = await service.getFilterListFunc()
        return res.json({
          token,
          user,
          filterData,
        })
      }

      return res.json({
        token,
        user,
      })
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changePassword = async (_req: Request, res: Response) => {
    const { oldPassword, newPassword, id } = _req.body
    const user = (await UsersRepos.findAll({
      where: { id },
      include,
    })) as IUser[]
    const validPassword = bcrypt.compareSync(oldPassword, user[0].password)
    if (!validPassword) {
      return res
        .status(400)
        .json({ message: auth.notification.invalidOldPassword })
    }
    const errValidation: Result = validationResult(_req)
    if (!errValidation.isEmpty()) {
      const errors = errValidation.array()
      return res.status(400).json({
        message: `${auth.notification.errorValidation}: ${errors[0].msg}`,
        errValidation,
      })
    }
    const hashPassword = bcrypt.hashSync(newPassword, 7)
    try {
      await UsersRepos.update(id, { password: hashPassword })
      res.status(200).json('Ok')
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  resetPassword = async (_req: Request, res: Response) => {
    const { password, id } = _req.body
    const errValidation: Result = validationResult(_req)
    if (!errValidation.isEmpty()) {
      const errors = errValidation.array()
      return res.status(400).json({
        message: `${auth.notification.errorValidation}: ${errors[0].msg}`,
        errValidation,
      })
    }
    const hashPassword = bcrypt.hashSync(password, 7)
    try {
      await UsersRepos.update(id, { password: hashPassword })
      res.status(200).json('Ok')
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeAvatar = async (_req: Request, res: Response) => {
    const { id_avatarFiles, id } = _req.body
    try {
      await UsersRepos.update(id, { id_avatarFiles })
      res.status(200).json('Ok')
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  check = async (_req: Request, res: Response) => {
    const { username, id, rolesGroup } = _req.body
    try {
      const client = (await ClientsRepos.findOne({
        where: { id },
      })) as IClients
      if (client) {
        const token = generateAccessToken(client.id, 'Client', client.client)
        return res.json({
          token,
          user: { id: client.id, status: 'client', shortName: client.client },
        })
      }

      const token = generateAccessToken(id, rolesGroup, username)
      const user = (await UsersRepos.findOne({
        where: { id: id },
        include,
      })) as IUser
      if (
        user &&
        (user.RolesGroup.group === 'ADMIN' ||
          user.RolesGroup.group === 'SUPERADMIN' ||
          user.RolesGroup.group === 'Dispatcher')
      ) {
        const service = new incidentService()
        const filterData = await service.getFilterListFunc()
        return res.json({
          token,
          user,
          filterData,
        })
      }
      return res.json({
        token,
        user,
      })
    } catch (err) {
      if (err instanceof Error) {
        return res
          .status(400)
          .json({ message: `Unexpected error message ${err.message}` })
      } else {
        return res.status(400).json({ message: `Unexpected error ${err}` })
      }
    }
  }
  getActiveUsers = (_req: Request, res: Response) => {
    const dataFind = {
      ..._req.body,
      active: true,
      status: {
        [Op.not]: 'SUPERADMIN',
      },
    }
    UsersRepos.findAll({
      where: dataFind,
      include,
    })
      .then(user => {
        res.status(200).json(user)
      })
      .catch(err => res.status(500).json({ error: ['db error: ', err] }))
  }
  getUsers = (_req: Request, res: Response) => {
    UsersRepos.findAll({
      where: {
        ..._req.body,
        status: {
          [Op.not]: 'SUPERADMIN',
        },
      },
      include,
    })
      .then(user => {
        res.status(200).json(user)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  getFieldEngineers = async (_req: Request, res: Response) => {
    const departments = (await DepartmentsRepos.findAll({
      where: { active: true },
    })) as IDepartment[]
    const id_department = departments.find(
      item => item.department === 'FieldEngineers',
    )?.id
    UsersRepos.findAll({
      where: { id_department, active: true },
      include,
    })
      .then(user => {
        res.status(200).json(user)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  getDispatchers = async (_req: Request, res: Response) => {
    const departments = (await DepartmentsRepos.findAll({
      where: { active: true },
    })) as IDepartment[]
    const id_department = departments.find(
      item => item.department === 'Dispatcher',
    )?.id
    UsersRepos.findAll({
      where: { id_department, active: true },
      include,
    })
      .then(user => {
        res.status(200).json(user)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  getUserInfo = (_req: Request, res: Response) => {
    const { id } = _req.body
    UsersRepos.findAll({
      where: {
        id,
        status: {
          [Op.not]: 'SUPERADMIN',
        },
      },
      include,
    })
      .then(user => {
        const userData = user[0]
        res.status(200).json(userData)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteUser = async (_req: Request, res: Response) => {
    const { id, reasonOfDelete } = _req.body
    try {
      await UsersRepos.update(id, {
        active: false,
        reasonOfDelete,
      })
      const service = new divisionService()
      const newDivisionData = await service.getDivisionsData()
      res.status(200).json(newDivisionData)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullUserInArchive = async (_req: Request, res: Response) => {
    const { selectedUsers } = _req.body
    try {
      await UsersRepos.update(selectedUsers, {
        active: true,
        reasonOfDelete: '',
      })
      const users = await UsersRepos.findAll({
        where: { active: true },
        include,
      })
      res.status(200).json(users)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteUser = async (_req: Request, res: Response) => {
    const { selectedUsers } = _req.body
    try {
      await UsersRepos.destroy({
        where: { id: selectedUsers },
      })
      const users = await UsersRepos.findAll({ include })
      res.status(200).json(users)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeUserAppOptions = async (_req: Request, res: Response) => {
    const { id, appOptions } = _req.body
    try {
      await UsersRepos.update(id, {
        appOptions,
      })
      const user = (await UsersRepos.findOne({
        where: { id: id },
        include,
      })) as IUser
      res.status(200).json(user)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  updateUser = async (_req: Request, res: Response) => {
    const { id, userData } = _req.body
    const shortName = `${userData.lastName} ${userData.firstName.slice(
      0,
      1,
    )}.${userData.middleName.slice(0, 1)}.`
    try {
      await UsersRepos.update(id, { ...userData, shortName })
      const newUserData = await UsersRepos.findAll({
        where: { id },
        include,
      })
      res.status(200).json(newUserData[0])
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  updateProfile = async (_req: Request, res: Response) => {
    const { id, userData } = _req.body
    const shortName = `${userData.lastName} ${userData.firstName.slice(
      0,
      1,
    )}.${userData.middleName.slice(0, 1)}.`
    try {
      await UsersRepos.update(id, { ...userData, shortName })
      const { id_division, id_department } = userData
      const dataFind = { id_division, id_department, active: true }
      const rolesGroup = await UsersRepos.findAll({ where: dataFind, include })
      res.status(200).json(rolesGroup)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
