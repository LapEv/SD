import {
  NewOLA,
  NewSLA,
  ChangeOLA,
  ChangeSLA,
} from 'store/slices/sla/interfaces'

export interface SLAActions {
  getSLA: () => void
  getOLA: () => void
  newSLA: (data: NewSLA) => void
  newOLA: (data: NewOLA) => void
  deleteSLA: (data: string[]) => void
  deleteOLA: (data: string[]) => void
  changeSLA: (data: ChangeSLA) => void
  changeOLA: (data: ChangeOLA) => void
  setActiveSLA: (id: string) => void
  setActiveSection: (id: string) => void
}
