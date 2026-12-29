import React from 'react'
import { Modal } from '@mui/material'
import { AddAct } from '../components/Edit/AddAct'
import { DataAddAct } from '../interfaces'
import {
  useFiles,
  useIncidents,
  useAuth,
  useTableINC,
  useMessage,
} from 'hooks/index.hooks'
import { INC } from 'store/slices/incidents/interfaces'
import { createLogs } from '../components/Edit/createLogs'
import { ModalTitles, timeIntervalData } from '../data'
import { checkViewFiles } from 'store/slices/files'

export interface IAddActsModal {
  inc: INC | undefined
  newINC: INC
  setNewINC: (data: INC) => void
}

export const AddActsModal = ({ inc, newINC, setNewINC }: IAddActsModal) => {
  const [{ addAct, viewFiles }, { setAddAct, setViewFiles }] = useFiles()
  const [, { changeINCAddFiles }] = useIncidents()
  const [{ user }] = useAuth()
  const [{ timeInterval }] = useTableINC()
  const [, { setMessage }] = useMessage()

  const modalClientRef = React.createRef()

  const handleModalAddAct = ({ state, files, act }: DataAddAct) => {
    if (!state) {
      setAddAct({ status: false, id_incFiles: '' })
      return
    }
    if (!files?.length) {
      setMessage({
        text: 'Такие файлы уже существуют. Обратитесь к администратору.',
        type: 'error',
      })
      setAddAct({ status: false, id_incFiles: '' })
      return
    }
    if (files?.length) {
      const _newINC = {
        ...newINC,
        act: [...newINC.act, ...(act as string[])],
        files,
        Files: files,
      }
      setNewINC(_newINC)
      const logs = createLogs(_newINC, inc as INC, user.id as string)
      const currentDate = new Date()
      const endDate = currentDate.setDate(
        currentDate.getDate() - (timeInterval ?? timeIntervalData[0].value),
      )
      changeINCAddFiles({
        endDate: timeInterval === 0 ? 0 : new Date(endDate),
        logs,
        id: _newINC.id,
        authorId: user.id as string,
      })
      setAddAct({ status: false, id_incFiles: '' })
      checkViewFiles({ id: newINC.id, files })
      setViewFiles({ idINC: viewFiles.idINC, files })
      return
    }
  }

  return (
    <Modal
      open={addAct.status}
      onClose={handleModalAddAct}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description">
      {addAct ? (
        <AddAct
          ref={modalClientRef}
          handleModalAddAct={handleModalAddAct}
          title={ModalTitles.addActs}
          incident={addAct.incident as string}
          id_incFiles={addAct.id_incFiles as string}
          files={addAct.files}
        />
      ) : (
        <></>
      )}
    </Modal>
  )
}
