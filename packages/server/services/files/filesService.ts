import type { Request, Response } from 'express'
import { ClientsRepos, FilesRepos, UsersRepos } from 'db'
import * as fs from 'fs'
import dotenv from 'dotenv'
import { FileArray, UploadedFile } from 'express-fileupload'
import { include } from 'services/index.services'
import { order as OrderClient } from 'services/index.services'
import {
  IClients,
  FILES,
  IUser,
  UserFiles,
  FilesForUser,
} from 'models/index.models'
import { AppConst } from 'data/const'
import { includesContacts } from 'services/clients/clients'
import { filesPath } from 'data/app'
dotenv.config({ path: '../../.env' })

const isEmptyDir = async (dir: string, id: string) => {
  if (!fs.existsSync(dir)) {
    return true
  }
  const files = fs.readdirSync(dir)
  if (files.length <= 0) {
    return true
  }
  try {
    await Promise.all(
      files.map(f =>
        fs.rmSync(`${dir}/${f}`, {
          recursive: true,
          force: true,
        }),
      ),
    )
    await FilesRepos.destroy({
      where: { id_avatarFiles: id },
    })
    return true
  } catch (err) {
    return err as Error
  }
}

export class filesService {
  uploadFiles = async (_req: Request, res: Response) => {
    const { incident, filesName, id_incFiles } = _req.body
    const { files } = _req.files as FileArray
    const typeDir = AppConst.fileDirectories.IncidentActs
    const pathFiles =
      process.env.NODE_ENV === 'development'
        ? `${filesPath}/${typeDir}/${incident}/${filesName}`
        : `${process.env.FILE_PATH}/${typeDir}/${incident}/${filesName}`
    try {
      if (files.constructor !== Array) {
        const file = files as UploadedFile
        const uploadedFiles = [
          {
            name: filesName,
            size: file.size,
            mimetype: file.mimetype,
            path: `${typeDir}/${incident}/${filesName}`,
            id_incFiles,
          },
        ]
        if (!fs.existsSync(pathFiles)) {
          file.mv(pathFiles)
          const newFiles = await FilesRepos.bulkCreate(uploadedFiles)
          res.status(200).json(newFiles)
          return
        }
        res.status(200).json(uploadedFiles)
        return
      }
      const uploadedFiles = files
        .map((item: UploadedFile, index: number) => {
          const filePath =
            process.env.NODE_ENV === 'development'
              ? `${filesPath}/${typeDir}/${incident}/${filesName[index]}`
              : `${process.env.FILE_PATH}/${typeDir}/${incident}/${filesName[index]}`
          if (!fs.existsSync(filePath)) {
            item.mv(filePath)
            return {
              name: filesName[index],
              size: item.size,
              mimetype: item.mimetype,
              path: `${typeDir}/${incident}/${filesName[index]}`,
              id_incFiles,
            }
          }
          return {}
        })
        .filter(item => item.name)
      const newFiles = await FilesRepos.bulkCreate(uploadedFiles)
      res.status(200).json(newFiles)
    } catch (err) {
      res.status(500).json({ error: ['db error:', err as Error] })
    }
  }
  uploadAvatars = async (_req: Request, res: Response) => {
    const { id, fileName, id_avatarFiles } = _req.body
    const { file } = _req.files as FileArray
    const typeDir = AppConst.fileDirectories.Avatar
    const pathCheckFiles =
      process.env.NODE_ENV === 'development'
        ? `${filesPath}/${typeDir}/${id}/`
        : `${process.env.FILE_PATH}/${typeDir}/${id}/`
    const pathFiles = `${pathCheckFiles}${fileName}`
    try {
      await isEmptyDir(pathCheckFiles, id)
      const selectedFile = file as UploadedFile
      if (!fs.existsSync(pathFiles)) {
        selectedFile.mv(pathFiles)
      }
      const uploadedFiles = [
        {
          name: fileName,
          size: selectedFile.size,
          mimetype: selectedFile.mimetype,
          path: `${typeDir}/${id}/${fileName}`,
          id_avatarFiles,
        },
      ]
      await FilesRepos.bulkCreate(uploadedFiles)
      await UsersRepos.update(id, { id_avatarFiles })
      const user = (await UsersRepos.findOne({
        where: { id: id },
        include,
      })) as IUser
      res.status(200).json(user)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  uploadClientAvatars = async (_req: Request, res: Response) => {
    const { id, fileName, id_avatarClientFiles } = _req.body
    const { file } = _req.files as FileArray
    const typeDir = AppConst.fileDirectories.ClientAvatars
    const pathCheckFiles =
      process.env.NODE_ENV === 'development'
        ? `${filesPath}/${typeDir}/${id}/`
        : `${process.env.FILE_PATH}/${typeDir}/${id}/`
    const pathFiles = `${pathCheckFiles}${fileName}`
    try {
      await isEmptyDir(pathCheckFiles, id)
      const selectedFile = file as UploadedFile
      if (!fs.existsSync(pathFiles)) {
        selectedFile.mv(pathFiles)
      }
      const files = (await FilesRepos.findAll({
        where: { id_avatarClientFiles: id },
      })) as FILES[]
      const filesIDs = files.map(({ id }) => id)
      await FilesRepos.delete(filesIDs)

      const uploadedFiles = [
        {
          name: fileName,
          size: selectedFile.size,
          mimetype: selectedFile.mimetype,
          path: `${typeDir}/${id}/${fileName}`,
          id_avatarClientFiles,
        },
      ]
      await FilesRepos.bulkCreate(uploadedFiles)
      await ClientsRepos.update(id, { id_avatarClientFiles })
      const clients = await ClientsRepos.findAll({
        where: { active: true },
        include: includesContacts,
        order: OrderClient,
      })
      res.status(200).json(clients)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getFilesData = async (_req: Request, res: Response) => {
    try {
      const files = await FilesRepos.findAll({})
      res.status(200).json(files)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getFile = async (_req: Request, res: Response) => {
    const { pathfile } = _req.body
    try {
      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getViewFile = async (_req: Request, res: Response) => {
    const { pathfile } = _req.body
    try {
      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  getAvatar = async (_req: Request, res: Response) => {
    const { pathfile } = _req.body
    console.log('pathfile = ', pathfile)
    try {
      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  getClientAvatar = async (_req: Request, res: Response) => {
    const { pathfile } = _req.body
    try {
      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  getAvatarByClientId = async (_req: Request, res: Response) => {
    const { id } = _req.body
    try {
      const client = (await ClientsRepos.findOne({
        where: { id },
        include: includesContacts,
      })) as IClients
      const pathfile = client?.Files![0].path

      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  getAvatarListUser = async (_req: Request, res: Response) => {
    try {
      const { id_avatarFiles } = _req.body
      if (!id_avatarFiles) {
        res.status(200).json(null)
      }
      const user = (await UsersRepos.findOne({
        where: { id_avatarFiles },
        include,
      })) as UserFiles
      const _user = user.Files.find(item =>
        item.path.includes('Avatar'),
      ) as FilesForUser
      const pathfile = _user.path

      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  getAvatarListClient = async (_req: Request, res: Response) => {
    try {
      const { id_avatarFiles } = _req.body
      if (!id_avatarFiles) {
        res.status(200).json(null)
      }
      const user = (await ClientsRepos.findOne({
        where: { id_avatarFiles },
        include,
      })) as UserFiles
      const _user = user.Files.find(item =>
        item.path.includes('ClientAvatar'),
      ) as FilesForUser
      const pathfile = _user.path

      const pathFileServer =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${pathfile}`
          : `${process.env.FILE_PATH}/${pathfile}`
      res.status(200).download(pathFileServer)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  deleteAvatar = async (_req: Request, res: Response) => {
    const { id } = _req.body
    try {
      const typeDir = AppConst.fileDirectories.Avatar
      const pathCheckFiles =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${typeDir}/${id}/`
          : `${process.env.FILE_PATH}/${typeDir}/${id}/`
      await isEmptyDir(pathCheckFiles, id)
      await UsersRepos.update(id, { id_avatarFiles: '' })
      const user = (await UsersRepos.findOne({
        where: { id: id },
        include,
      })) as IUser
      res.status(200).json(user)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  deleteClientAvatar = async (_req: Request, res: Response) => {
    const { id } = _req.body
    try {
      const typeDir = AppConst.fileDirectories.ClientAvatars
      const pathCheckFiles =
        process.env.NODE_ENV === 'development'
          ? `${filesPath}/${typeDir}/${id}/`
          : `${process.env.FILE_PATH}/${typeDir}/${id}/`
      await isEmptyDir(pathCheckFiles, id)
      await ClientsRepos.update(id, { id_avatarClientFiles: '' })
      const clients = await ClientsRepos.findAll({
        where: { active: true },
        include: includesContacts,
        order: OrderClient,
      })
      const files = (await FilesRepos.findAll({
        where: { id_avatarClientFiles: id },
      })) as FILES[]
      const filesIDs = files.map(({ id }) => id)
      await FilesRepos.delete(filesIDs)
      res.status(200).json(clients)
    } catch (err) {
      res.status(500).json({ error: ['db error: ', err as Error] })
    }
  }
  changeClientAvatar = async (_req: Request, res: Response) => {
    const { id_avatarClientFiles, id } = _req.body
    try {
      await ClientsRepos.update(id, { id_avatarClientFiles })
      const files = (await FilesRepos.findAll({
        where: { id_avatarClientFiles: id },
      })) as FILES[]
      const filesIDs = files.map(({ id }) => id)
      await FilesRepos.update(filesIDs, { id_avatarClientFiles })
      res.status(200).json('Ok')
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
