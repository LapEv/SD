import React, { memo, useEffect, useState } from 'react'
import { useAuth, useIncidents, useMessage, useFiles } from 'hooks/index.hooks'
import {
  DropDownINConTable,
  emptyOptionsDD,
  Options,
} from 'components/index.components'
import { Modal } from '@mui/material'
import { ModalTitles, logs } from '../../data'
import { ChangeStatus } from '../../Modals/ChangeStatus'
import {
  IStatus,
  IModalStatus,
  DataCloseINC,
  DataCommentWaitINC,
  DataCommentCancelINC,
} from '../../interfaces'
import { INCStatuses } from 'store/slices/incidents/interfaces'
import { CommentWaitINC } from './CommentWaitINC'
import { CommentReturnINC } from './CommentReturnINC'
import { convertTSToCurrentTZ } from 'utils/index.utils'
import { CommentCancel } from './CommentCancel'

export const Status = memo(
  ({
    value,
    id,
    incident,
    timeSLA,
    executor,
    id_incExecutor,
    responsible,
    comment,
    typeCompletedWork,
    commentCloseCheck,
    act,
    spaceParts,
    Files,
  }: IStatus) => {
    const [, { setMessage }] = useMessage()
    const [{ viewFilePanel }, { checkViewFiles }] = useFiles()
    const modalClientRef = React.createRef()
    const [modal, setModal] = useState<IModalStatus>({
      status: false,
      data: emptyOptionsDD,
      modalName: '',
    })
    const [{ user }] = useAuth()
    const [{ incStatuses, typesCompletedWork }, { changeStatus }] =
      useIncidents()
    const [status, setStatus] = useState<Options>({ label: value, id: '' })

    const setData = (data: Options) => {
      const newStatus = incStatuses.find(
        item => item.id === data.id,
      ) as INCStatuses
      const oldStatus = incStatuses.find(
        item => item.id === status.id,
      ) as INCStatuses
      if (oldStatus.stateNumber === newStatus.stateNumber) return
      const currentDate = new Date().toISOString()
      const log = {
        User: {
          id: user.id as string,
          shortName: user.shortName as string,
          firstName: user.firstName as string,
          lastName: user.lastName as string,
          username: user.username as string,
          middleName: user.middleName as string,
          active: true as boolean,
        },
        log: {
          id_incLog: id,
          time: currentDate,
          log: `${logs.actionComment.changeStatus.first}${incident}${logs.actionComment.changeStatus.second}${newStatus.statusINC}`,
          id_incLogUser: user.id!,
        },
      }
      if (newStatus.statusINC === 'Отмена') {
        setModal({
          status: true,
          data,
          modalName: 'commentCancel',
          incident,
          id_incFiles: id,
        })
        return
      }

      if (oldStatus.stateNumber === 1) {
        if (newStatus.stateNumber > 2) {
          setMessage({
            text: `Нельзя перевести в статус выше, чем "${incStatuses[1].statusINC}"! `,
            type: 'warning',
          })
          return
        }
        changeStatus({
          id,
          incident,
          id_incStatus: newStatus.id,
          status: newStatus.statusINC,
          id_incUser: user.id as string,
          userAccepted: user.shortName,
          timeRegistration: currentDate,
          log,
          executor,
          id_incExecutor,
          timeSLA,
          authorId: user.id as string,
        })
      }
      if (oldStatus.statusINC === 'Зарегистрирован') {
        if (newStatus.stateNumber === 1) {
          setMessage({
            text: `Нельзя перевести в статус ниже, чем "${incStatuses[1].statusINC}"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC !== 'В работе') {
          setMessage({
            text: `Нельзя перевести в статус выше, чем "${incStatuses[2].statusINC}"! `,
            type: 'warning',
          })
          return
        }
        if (executor === '') {
          setMessage({
            text: `Не выбран исполнитель! Выберите исполнителя!`,
            type: 'warning',
          })
          return
        }
        if (responsible === '') {
          setMessage({
            text: `Не выбран ответственный! Выберите ответственного!`,
            type: 'warning',
          })
          return
        }
        changeStatus({
          id,
          incident,
          id_incStatus: newStatus.id,
          status: newStatus.statusINC,
          id_incResponsible: user.id!,
          responsible: user.shortName,
          timeInWork: currentDate,
          timeSLA,
          log,
          executor,
          id_incExecutor,
          authorId: user.id as string,
        })
      }
      if (oldStatus.statusINC === 'В работе') {
        if (
          newStatus.statusINC === 'Зарегистрирован' ||
          newStatus.statusINC === 'Закрыт' ||
          newStatus.statusINC === 'Новая'
        ) {
          setMessage({
            text: `Нельзя назначить статус "${newStatus.statusINC}"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC === 'Ожидание ЗИП/оборудования') {
          setModal({
            status: true,
            data,
            modalName: 'commentWaitINC',
            incident,
            id_incFiles: id,
          })
          return
        }
        if (newStatus.statusINC === 'Решён') {
          if (executor === '') {
            setMessage({
              text: `Нельзя перевести в статус "Решён" без исполнителя! Выберите исполнителя!`,
              type: 'warning',
            })
            return
          }
          if (responsible === '') {
            setMessage({
              text: `Нельзя перевести в статус "Решён" без ответственного! Выберите ответственного!`,
              type: 'warning',
            })
            return
          }

          const modalDop = incStatuses.find(({ id }) => id === data.id)?.modal
          if (modalDop && modalDop === 'closeINC') {
            setModal({
              status: true,
              data,
              modalName: 'closeINC',
              incident,
              id_incFiles: id,
            })
            return
          }
        }
      }
      if (oldStatus.statusINC === 'Выполнено') {
        if (
          newStatus.statusINC !== 'Решён' &&
          newStatus.statusINC !== 'В работе' &&
          newStatus.statusINC !== 'Ожидание ЗИП/оборудования'
        ) {
          setMessage({
            text: `Нельзя назначить статус "${newStatus.statusINC}"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC === 'Ожидание ЗИП/оборудования') {
          setModal({
            status: true,
            data,
            modalName: 'commentWaitINC',
            incident,
            id_incFiles: id,
          })
          return
        }
        if (newStatus.statusINC === 'Решён') {
          setModal({
            status: true,
            data,
            modalName: 'closeINC',
            incident,
            id_incFiles: id,
          })
          return
        }
        if (newStatus.statusINC === 'В работе') {
          setModal({
            status: true,
            data,
            modalName: 'commentReturnINC',
            incident,
            id_incFiles: id,
          })
          return
        }
      }
      if (oldStatus.statusINC === 'Ожидание ЗИП/оборудования') {
        if (newStatus.statusINC !== 'В работе') {
          setMessage({
            text: `Из ожидания можно вернуть только в статус "В работе"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC === 'В работе') {
          changeStatus({
            id,
            incident,
            id_incStatus: newStatus.id,
            status: newStatus.statusINC,
            timeSLA,
            log,
            executor,
            id_incExecutor,
            authorId: user.id as string,
          })
        }
      }
      if (oldStatus.statusINC === 'Отмена') {
        if (newStatus.statusINC !== 'В работе') {
          setMessage({
            text: `Из ожидания можно вернуть только в статус "В работе"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC === 'В работе') {
          setModal({
            status: true,
            data,
            modalName: 'commentReturnINC',
            incident,
            id_incFiles: id,
          })
        }
      }
      if (oldStatus.statusINC === 'Решён') {
        if (newStatus.statusINC === 'Закрыт') {
          setMessage({
            text: `Нельзя назначить статус "${newStatus.statusINC}"! Это может сделать либо Заказчик, либо закроется автоматически по истечению срока!`,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC !== 'В работе') {
          setMessage({
            text: `Из статуса "Решён" можно вернуть только в статус "В работе"! `,
            type: 'warning',
          })
          return
        }
        if (newStatus.statusINC === 'В работе') {
          setModal({
            status: true,
            data,
            modalName: 'commentReturnINC',
            incident,
            id_incFiles: id,
          })
          return
        }
      }
      setStatus(data)
    }

    const handleModalCloseINC = ({
      state,
      typeCompletedWork,
      commentCloseCheck,
      files,
      spaceParts,
      data,
      act,
    }: DataCloseINC) => {
      if (state === false) {
        setModal({
          status: false,
          modalName: '',
          data: emptyOptionsDD,
        })
        return
      }
      const currentDate = new Date().toISOString()
      const log = {
        User: {
          id: user.id as string,
          shortName: user.shortName as string,
          firstName: user.firstName as string,
          lastName: user.lastName as string,
          username: user.username as string,
          middleName: user.middleName as string,
          active: true as boolean,
        },
        log: {
          id_incLog: id,
          time: currentDate,
          log: `${logs.actionComment.changeStatus.first}${incident}${logs.actionComment.changeStatus.second}${data.label}. Тип решения: ${typeCompletedWork?.label ?? ''}. Комментарий: ${commentCloseCheck ?? ''}. ЗИП: ${spaceParts ?? ''}`,
          id_incLogUser: user.id!,
        },
      }
      if (files?.length) {
        changeStatus({
          id,
          incident,
          id_incStatus: data.id,
          status: data.label,
          typeCompletedWork: typeCompletedWork?.label,
          id_typeCompletedWork: typeCompletedWork?.id,
          commentCloseCheck,
          spaceParts,
          files: files,
          Files: files,
          act,
          timeCloseCheck: currentDate,
          id_incClosingCheck: user.id!,
          userClosingCheck: user.shortName,
          log,
          executor,
          id_incExecutor,
          timeSLA,
          authorId: user.id as string,
        })
        checkViewFiles({ id, files })
        setStatus(data)
        setModal({
          status: false,
          modalName: '',
          data: emptyOptionsDD,
        })

        return
      }
      changeStatus({
        id,
        incident,
        id_incStatus: data.id,
        status: data.label,
        typeCompletedWork: typeCompletedWork?.label,
        id_typeCompletedWork: typeCompletedWork?.id,
        commentCloseCheck,
        spaceParts,
        timeCloseCheck: currentDate,
        id_incClosingCheck: user.id!,
        userClosingCheck: user.shortName,
        log,
        executor,
        id_incExecutor,
        timeSLA,
        authorId: user.id as string,
      })
      setStatus(data)
      setModal({
        status: false,
        modalName: '',
        data: emptyOptionsDD,
      })
    }

    const handleModalWaitReturnINC = ({
      state,
      data,
      newComment,
    }: DataCommentWaitINC) => {
      if (state === false) {
        setModal({
          status: false,
          modalName: '',
          data: emptyOptionsDD,
        })
        return
      }
      const currentDate = new Date().toISOString()
      const log = {
        User: {
          id: user.id as string,
          shortName: user.shortName as string,
          firstName: user.firstName as string,
          lastName: user.lastName as string,
          username: user.username as string,
          middleName: user.middleName as string,
          active: true as boolean,
        },
        log: {
          id_incLog: id,
          time: currentDate,
          log: `${logs.actionComment.changeStatus.first}${incident}${logs.actionComment.changeStatus.second}${data.label}. Комментарий: ${newComment ?? ''}`,
          id_incLogUser: user.id!,
        },
      }
      changeStatus({
        id,
        incident,
        id_incStatus: data.id,
        status: data.label,
        comment: comment
          ? `${comment} \n${convertTSToCurrentTZ(currentDate)}: ${user.shortName}: ${newComment}`
          : newComment,
        log,
        executor,
        id_incExecutor,
        typeCompletedWork: '',
        id_typeCompletedWork: '',
        timeDone: '',
        timeCloseCheck: '',
        id_incDone: '',
        userDone: '',
        id_incClosingCheck: '',
        userClosingCheck: '',
        timeSLA,
        authorId: user.id as string,
      })
      setModal({
        status: false,
        modalName: '',
        data: emptyOptionsDD,
      })
    }

    const handleModaCancelINC = ({
      state,
      data,
      newComment,
    }: DataCommentCancelINC) => {
      if (state === false) {
        setModal({
          status: false,
          modalName: '',
          data: emptyOptionsDD,
        })
        return
      }
      const currentDate = new Date().toISOString()
      const log = {
        User: {
          id: user.id as string,
          shortName: user.shortName as string,
          firstName: user.firstName as string,
          lastName: user.lastName as string,
          username: user.username as string,
          middleName: user.middleName as string,
          active: true as boolean,
        },
        log: {
          id_incLog: id,
          time: currentDate,
          log: `${logs.actionComment.changeStatus.first}${incident}${logs.actionComment.changeStatus.second}${data.label}. Комментарий: ${newComment ?? ''}`,
          id_incLogUser: user.id!,
        },
      }
      const cancelTypeCompletedWork = typesCompletedWork.find(
        ({ typeCompletedWork }) => typeCompletedWork.includes('Отмен'),
      )

      changeStatus({
        id,
        incident,
        id_incStatus: data.id,
        status: data.label,
        comment: comment
          ? `${comment} \n${convertTSToCurrentTZ(currentDate)}: ${user.shortName}: ${newComment}`
          : newComment,
        log,
        executor,
        id_incExecutor,
        timeDone: '',
        id_incDone: '',
        userDone: '',
        timeSLA,
        typeCompletedWork: cancelTypeCompletedWork?.typeCompletedWork,
        id_typeCompletedWork: cancelTypeCompletedWork?.id,
        commentCloseCheck,
        timeCloseCheck: currentDate,
        id_incClosingCheck: user.id!,
        userClosingCheck: user.shortName,
        timeClose: currentDate,
        id_incClosing: user.id!,
        userClosing: user.shortName,
        responsible,
        id_incResponsible: user.id!,
        authorId: user.id as string,
      })

      setModal({
        status: false,
        modalName: '',
        data: emptyOptionsDD,
      })
    }

    useEffect(() => {
      const incStatus = incStatuses.find(
        ({ statusINC }) => statusINC === value,
      ) as INCStatuses
      if (incStatus) {
        setStatus({ label: incStatus.statusINC, id: incStatus.id })
      }
    }, [value, incStatuses])

    return (
      <>
        <Modal
          disableEscapeKeyDown={viewFilePanel}
          open={modal.status}
          onClose={() => setModal({ status: false, data: emptyOptionsDD })}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description">
          {modal.modalName === 'closeINC' ? (
            <ChangeStatus
              ref={modalClientRef}
              handleModal={handleModalCloseINC}
              title={ModalTitles.closeINC}
              data={modal.data}
              incident={modal.incident as string}
              id_incFiles={modal.id_incFiles as string}
              typeCompletedWork={typeCompletedWork}
              commentCloseCheck={commentCloseCheck}
              act={act as string}
              spaceParts={spaceParts as string}
              id={id}
              Files={Files}
              status={status}
            />
          ) : modal.modalName === 'commentWaitINC' ? (
            <CommentWaitINC
              ref={modalClientRef}
              handleModal={handleModalWaitReturnINC}
              title={ModalTitles.commentWaitINC}
              data={modal.data}
              incident={modal.incident as string}
            />
          ) : modal.modalName === 'commentReturnINC' ? (
            <CommentReturnINC
              ref={modalClientRef}
              handleModal={handleModalWaitReturnINC}
              title={ModalTitles.commentReturnINC}
              data={modal.data}
              incident={modal.incident as string}
            />
          ) : modal.modalName === 'commentCancel' ? (
            <CommentCancel
              ref={modalClientRef}
              handleModal={handleModaCancelINC}
              title={ModalTitles.commentCancelINC}
              data={modal.data}
              incident={modal.incident as string}
            />
          ) : (
            <></>
          )}
        </Modal>
        <DropDownINConTable
          data={incStatuses.map(({ statusINC, id }) => {
            return {
              ['label']: statusINC,
              ['id']: id as string,
            }
          })}
          onChange={setData}
          value={status.label}
        />
      </>
    )
  },
)
