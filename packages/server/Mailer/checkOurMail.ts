import { SystemRepos } from 'db'
import { ISystem } from 'models/index.models'

export const checkOurMail = async () => {
  const systemOptions = (await SystemRepos.findAll({})) as ISystem[]
  const { incident } = systemOptions[0]
  return incident.emailTechnicalSupport ?? ''
}
