import {
  useAuth,
  useRoles,
  useStructure,
  useAddresses,
  useClassifier,
  useClients,
  useContracts,
  useObjects,
  useSLA,
  useIncidents,
  useFiles,
  useEngineer,
  useSystem,
} from 'hooks/index.hooks'

export const checkLoading = () => {
  const [{ isLoadingAuth }] = useAuth()
  const [{ isLoadingAddress }] = useAddresses()
  const [{ isLoadingRoles }] = useRoles()
  const [{ isLoadingStructure }] = useStructure()
  const [{ isLoadingClassifier }] = useClassifier()
  const [{ isLoadingClients }] = useClients()
  const [{ isLoadingContracts }] = useContracts()
  const [{ isLoadingObjects }] = useObjects()
  const [{ isLoadingSLA }] = useSLA()
  const [{ isLoadingINC }] = useIncidents()
  const [{ isLoadingFiles }] = useFiles()
  const [{ isLoadingEngineerINC }] = useEngineer()
  const [{ isLoadingSystem }] = useSystem()

  if (
    isLoadingAuth ||
    isLoadingRoles ||
    isLoadingStructure ||
    isLoadingAddress ||
    isLoadingClassifier ||
    isLoadingClients ||
    isLoadingContracts ||
    isLoadingObjects ||
    isLoadingSLA ||
    isLoadingINC ||
    isLoadingFiles ||
    isLoadingEngineerINC ||
    isLoadingSystem
  )
    return true
  return false
}
