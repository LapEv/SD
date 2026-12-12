import { Request, Response, NextFunction } from 'express'
import jwt, { Secret, JwtPayload } from 'jsonwebtoken'
import { Roles, RolesGroupRepos } from 'db'
import { IRoles, IRolesGroup } from 'models/index.models'
const { SECRET_KEY } = process.env

const include = [
  {
    model: Roles,
    required: true,
    attributes: ['id', 'role', 'nameRole'],
  },
]

export const roleMiddleware = (roles: string[]) => {
  return async function (req: Request, res: Response, next: NextFunction) {
    if (req.method === 'OPTIONS') {
      next()
    }
    try {
      const token = req.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return res.status(403).json({ message: 'The user is not logged in' })
      }
      const verifycode = jwt.verify(token, SECRET_KEY as Secret)
      const { rolesGroup } = verifycode as JwtPayload
      let hasRole = roles.includes('ALL' as never) ? true : false
      if (roles.includes(rolesGroup as never)) {
        hasRole = true
      }
      const groupRoles = (await RolesGroupRepos.findAll({
        where: { group: rolesGroup },
        include,
      })) as IRolesGroup[]
      groupRoles[0].Roles.forEach(({ role }: IRoles) => {
        if (roles.includes(role as never)) {
          hasRole = true
        }
      })
      if (!hasRole) {
        return res.status(403).json({ message: "You don't have access!" })
      }
      next()
    } catch (e) {
      return res.status(403).json({ message: 'The user is not logged in' })
    }
  }
}
