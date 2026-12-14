export interface ITemplates {
  nameTemplate: string
  addressFrom: string
  addressTo: string
  subject: string
  client: string
  contract: string
  markINC: string
  markObject: string
  markComment: string
  changeStatusText: string
  codeInWork: number
  commentInWork: string
  codeResolved: number
  commentResolved: string
  incText: string
  applicant: string
  applicantContacts: string
}

export const templates: ITemplates[] = [
  {
    nameTemplate: 'Dixy',
    addressFrom: 'e_lap@mail.ru', // itilium@dixy.ru
    addressTo: 'e_lap@mail.ru', // itilium@dixy.ru
    subject: 'Назначение наряда рабочей группе',
    client: 'Дикси',
    contract: 'КТО',
    markINC: 'Вашей группе назначен наряд ',
    markObject: 'Клиент:',
    markComment: 'Описание обращения:',
    changeStatusText: 'ChangeOfState:',
    codeInWork: 2,
    commentInWork: '',
    codeResolved: 37,
    commentResolved: 'Выполнено',
    incText: 'job.#',
    applicant: 'Client SD',
    applicantContacts: '+74951234567',
  },
]
