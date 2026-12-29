import { Dayjs } from 'dayjs'
import { IINCLogs } from 'store/slices/engineer/interface'
import { FilesData } from 'store/slices/files/interfaces'
import { INC, Order } from 'store/slices/incidents/interfaces'
import {
  IColumnOptions,
  IFilterListOptions,
} from 'store/slices/tableINC/interfaces'

export interface INC_Data {
  edit: string
  indicator: string
  id: string
  incident: string
  numberINC: string
  clientINC: string
  timeSLA: Date
  status: string
  client: string
  legalName: string
  contract: string
  object: string
  address: string
  coordinates: string
  region: string
  userAccepted: string
  timeRegistration: Date
  sla: string
  methodsReuqest: methodsReuqest
  equipment: string
  model: string
  typicalMalfunction: string
  executor: string
  responsible: string
  timeInWork: Date
  description: string
  comment: string
  applicant: string
  applicantContacts: string
  userDone: string
  timeDone: Date
  userClosingCheck: string
  timeCloseCheck: Date
  typeOfWork: string
  typeCompletedWork: string
  commentCloseCheck: string
  overdue: boolean
  act: string
  spaceParts: string
  userClosing: string
  timeClose: Date
  commentClose: string
  rating: string
  parentalIncident: string
  relatedIncident: string
}

export interface INC_HeadCell {
  number: number
  id: keyof INC_Data
  label: string
  width: number
  type: INC_CellType
  minWidth: number
  maxWidth: number
  hideable?: boolean
  sortable?: boolean
  filterable?: boolean
  disableColumn: boolean
  disablePadding?: boolean
  numeric?: boolean
  noChangeSettings: boolean
}

export type INC_CellType =
  'value' | 'system' | 'custom' | 'dateTime' | 'boolean' | 'list'

export interface AnswerIndicatorData {
  percent: number
  value: number
  indicator: string
  timeleft?: string
}

export interface IIndicatorCell {
  timeSLA: string
  timeReg: string
  timeCloseCheck: string
  status?: string
  inc?: string
  classContainer?: string
  theme: 'light' | 'dark'
}

export interface Settings {
  dense: boolean
  order: Order
  orderBy: keyof INC_Data
  page: number
  rowsPerPage: number
  showCellBorders: boolean
  showColumnBorders: boolean
  timeInterval: number
  // selected: string[]
  columnOptions: IColumnOptions[]
  filterListOptions: IFilterListOptions[]
  notificationsINC: INotificationINCData
}

export interface SettingsFromTemplate {
  dense: boolean
  order: Order
  orderBy: keyof INC_Data
  rowsPerPage: number
  showCellBorders: boolean
  showColumnBorders: boolean
  timeInterval: number
  filterListOptions: IFilterListOptions[]
}

export interface IFilterTriggers {
  item: IFilterListOptions
  setFilterList: (data: IFilterListOptions[]) => void
  filterList: IFilterListOptions[]
}

export interface IFilterValue {
  item: IFilterListOptions
  onFilter: (data: string | Dayjs | boolean) => void
  disabled: boolean
  filterList: IFilterListOptions[]
}

export interface IFilter {
  handleCloseFilterPanel: () => void
}

export interface INotificationINCData {
  newINC: boolean
  newINCfromMail: boolean
  changeStatus: boolean
  changeExecutor: boolean
  changeResponsible: boolean
  changeINC: boolean
  changeINCAddFiles: boolean
}
export interface ICells {
  value: string
  type: string
  width: number
  minWidth: number
  labelId: string
  id: string
  row: INC
}

export interface IColumns {
  index: number
  cell: INC_HeadCell
}

export interface IOperator {
  id: number
  operator: IOperatorType
  operatorLabel: string
  needValue: boolean
  value: string
}

export type IOperatorType =
  | 'contains'
  | 'doesNotContain'
  | 'equals'
  | 'doesNotEqual'
  | 'startsWith'
  | 'endsWith'
  | 'isEmpty'
  | 'isNotEmpty'

export interface ModalImageProps {
  image?: string
  id: string
  incident: string
  inc?: INC
  options?: OptionsChangeINC
}

export interface OptionsChangeINC {
  contract: boolean
  object: boolean
  sla: boolean
  typeOfWork: boolean
  equipment: boolean
  model: boolean
  typicalMalfunction: boolean
  status?: string
  id_incStatus?: string
}

export interface ChooseModalProps {
  modalImage?: string
  handleModal: (state: boolean) => void
  title?: string
  id?: string
  incident?: string
  inc?: INC
  options?: OptionsChangeINC
}

export interface AddValuesProps {
  list: {
    name: string
    label: string
    value: string
    validation: object
    type: string
    required: boolean
    tabIndex: number
  }[]
}

export interface CloseINCProps {
  modalImage?: string
  handleModal: (data: DataCloseINC) => void
  title?: string
  data: Options
  incident: string
  id_incFiles: string
  typeCompletedWork?: string
  commentCloseCheck?: string
  act?: string | string[]
  spaceParts?: string | string[]
  id?: string
  Files?: FilesData[] | undefined
  status?: Options
}

export interface CommentWaitINCProps {
  modalImage?: string
  handleModal: (data: DataCommentWaitINC) => void
  title?: string
  data: Options
  incident: string
}

export interface CommentCancelINCProps {
  modalImage?: string
  handleModal: (data: DataCommentCancelINC) => void
  title?: string
  data: Options
  incident: string
}

export interface CommentReturnINCProps {
  modalImage?: string
  handleModal: (data: DataCommentWaitINC) => void
  title?: string
  data: Options
  incident: string
}

export interface AddActProps {
  modalImage?: string
  handleModalAddAct: (data: DataAddAct) => void
  title?: string
  incident: string
  id_incFiles: string
  files: FilesData[] | undefined
}

export interface DataCloseINC {
  state: boolean
  typeCompletedWork?: Options
  commentCloseCheck?: string
  files?: FilesData[]
  spaceParts?: string[]
  act?: string[]
  data: Options
}

export interface DataCommentWaitINC {
  state: boolean
  data: Options
  newComment: string
}

export interface DataCommentCancelINC {
  state: boolean
  data: Options
  newComment: string
}

export interface DataAddAct {
  state: boolean
  files?: FilesData[]
  act?: string[]
  incident?: string
  id_incFiles?: string
}

export interface Options {
  label: string
  id: string
  description?: string
  descriptionID?: string
}

export interface I_INCStatuses {
  statusINC: string
  id: string
  filterStatus: boolean
  idFilter: number
}

export interface I_INCClients {
  client: string
  id: string
  filterStatus: boolean
  idFilter: number
}

export interface I_INCContracts {
  contract: string
  id: string
  filterStatus: boolean
  idFilter: number
}

export interface IListFilter {
  label: string
  id: string
  filterStatus: boolean
  idFilter: number
}

export interface I_INCExecutor {
  shortName: string
  id: string
  filterStatus: boolean
  idFilter: number
}

export interface I_INCResponsible {
  shortName: string
  id: string
  filterStatus: boolean
  idFilter: number
}
export interface IListFilterComponent {
  setList: (data: IListFilter) => void
}

export enum methodsReuqest {
  manually = 'manually',
  email = 'email',
  web = 'web',
}

export enum overdueLabel {
  true = 'Просрочен',
  false = 'В срок',
}

export interface IStatus {
  value: string
  id: string
  incident: string
  responsible: string
  executor: string
  id_incExecutor: string
  // currentStatus: string
  timeSLA: string
  comment: string
  // changeINC: ({ id, incident, incidents }: idINC) => void
  typeCompletedWork: string
  commentCloseCheck: string
  act: string | string[]
  spaceParts: string | string[]
  Files: FilesData[] | undefined
}

export interface idINC {
  id: string
  incident: string
  incidents?: INC[]
}

export interface IModalStatus {
  status: boolean
  data: Options
  modalName?: string
  incident?: string
  id_incFiles?: string
}

export interface IExecutor {
  value: string
  id: string
  incident: string
  responsible: string
}

export interface IResponsible {
  value: string
  id: string
  incident: string
}

export interface IEditINC {
  row: INC
}

export interface ICellINC {
  label: string
  value: string | undefined
}

export interface ICellINCActs {
  label: string
  value: string | undefined
  files: FilesData[] | undefined
  idINC: string
  incident: string
  className?: string
}

export interface IDataINC {
  newINC: INC
}

export interface IEditDataINC {
  newINC: INC
  setNewINC: (data: INC) => void
}

export interface ITitleINC {
  newINC: INC
  handleModal: (data: boolean) => void
}

export interface IEditButtonsINC {
  inc: INC
  newINC: INC
  setNewINC: (data: INC) => void
  disabled: boolean
  handleModal: (data: boolean) => void
}

export interface INotificationComponent {
  label: string
  name: string
  setSettingsMenuOpen: (data: boolean) => void
}

export interface ITimeIntervalComponent {
  label: string
  value: number
  setSettingsMenuOpen: (data: boolean) => void
}

export interface ISavedButtonTemplate {
  setSettingsMenuOpen: (data: boolean) => void
}

export interface ILoadSavedTemplates {
  setSettingsMenuOpen: (data: boolean) => void
}

export interface ModalAnswerProps {
  title: string
  label: string
  handleModal: (state: boolean) => void
  type: string
  answerFromModal: (type: string, label: string, answer: boolean) => void
}

export interface ISocketData {
  id: string
  incident: string
  id_incUser?: string
  log?: IINCLogs
  typeCompletedWork?: string
  id_typeCompletedWork?: string
  commentCloseCheck?: string
  timeDone?: string
  id_incDone?: string
  userDone?: string
  id_incStatus?: string
  status?: string
  act?: string[]
  spaceParts?: string[]
  files?: FileList[]
  Files?: FileList[]
  id_incExecutor?: string
  executor?: string
  id_incResponsible?: string
  responsible?: string
  userID?: string
  userShortName?: string
  _incident?: string
}

export interface IPrintType {
  printType: string
  setPrintType: (data: string) => void
}

export interface IExportExcel {
  setExportExcel: (data: boolean) => void
}
