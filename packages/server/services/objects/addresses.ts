import type { Request, Response } from 'express'
import { AddressesRepos, Regions } from 'db'

export class addressService {
  newAddress = async (_req: Request, res: Response) => {
    try {
      await AddressesRepos.create({ ..._req.body, active: true })
      const addresses = await AddressesRepos.findAll({})
      res.status(200).json(addresses)
    } catch (err) {
      res
        .status(500)
        .json({ error: ['db error: unable to set new address', err as Error] })
    }
  }
  newAddressForObject = async (_req: Request, res: Response) => {
    try {
      const newAddr = await AddressesRepos.create({
        ..._req.body,
        active: true,
      })
      res.status(200).json(newAddr)
    } catch (err) {
      res
        .status(500)
        .json({ error: ['db error: unable to set new address', err as Error] })
    }
  }
  getAllAddresses = (_req: Request, res: Response) => {
    AddressesRepos.findAll({
      include: {
        model: Regions,
        attributes: ['region'],
        required: false,
      },
    })
      .then(item => res.status(200).json(item))
      .catch(err => res.status(500).json({ error: ['db error', err.status] }))
  }
  getAddresses = (_req: Request, res: Response) => {
    AddressesRepos.findAll({
      where: { active: true },
      include: {
        model: Regions,
        attributes: ['region'],
        required: false,
      },
    })
      .then(addresses => {
        res.status(200).json(addresses)
      })
      .catch(err => res.status(500).json({ error: ['db error', err] }))
  }
  deleteAddress = async (_req: Request, res: Response) => {
    const { selectedAddresses } = _req.body
    try {
      await AddressesRepos.update(selectedAddresses, {
        active: false,
      })
      const addresses = await AddressesRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(addresses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  fullDeleteAddress = async (_req: Request, res: Response) => {
    const { selectedAddresses } = _req.body
    try {
      await AddressesRepos.destroy({
        where: { id: selectedAddresses },
      })
      const addresses = await AddressesRepos.findAll({})
      res.status(200).json(addresses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  pullAddressFromArchive = async (_req: Request, res: Response) => {
    const { selectedAddresses } = _req.body
    try {
      await AddressesRepos.update(selectedAddresses, {
        active: true,
      })
      const users = await AddressesRepos.findAll({
        where: { active: true },
      })
      res.status(200).json(users)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
  changeAddress = async (_req: Request, res: Response) => {
    const { address, coordinates, activeRolesGroup } = _req.body
    try {
      await AddressesRepos.update(activeRolesGroup, {
        address,
        coordinates,
      })
      const addresses = await AddressesRepos.findAll({})
      res.status(200).json(addresses)
    } catch (err) {
      res.status(500).json({ error: ['db error', err as Error] })
    }
  }
}
