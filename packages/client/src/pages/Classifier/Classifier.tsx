import React, { memo, useEffect, useState } from 'react'
import { Container, Modal, Typography, List } from '@mui/material'
import { useAuth, useClassifier, useApp } from 'hooks/index.hooks'
import { DropDownMenu, MuiDiv } from 'components/index.components'
import { menuData, Equipments } from './'
import { ChooseModal } from './Modals/ChooseModal'

export const ClassifierPage = memo(() => {
  const modalClientRef = React.createRef()
  const [{ admin }] = useAuth()
  const [{ device }] = useApp()
  const [{ equipments }, { getClassifierEquipments, setActiveEquipment }] =
    useClassifier()
  const [modal, setModal] = useState<boolean>(false)
  const [modalImage, setModalImage] = useState<string>('')

  const checkClickMenu = (name: string | null) => {
    if (name) {
      setModal(true)
      setModalImage(name)
      setActiveEquipment('')
    }
  }

  const handleModal = (bool: boolean) => {
    setModal(bool)
  }

  useEffect(() => {
    getClassifierEquipments()
  }, [])

  return (
    <Container component="main" maxWidth="md" className={'mainHeaderForPages'}>
      <Modal
        open={modal}
        onClose={() => setModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <ChooseModal
          ref={modalClientRef}
          modalImage={modalImage}
          handleModal={handleModal}
        />
      </Modal>
      <MuiDiv className={'headerForPages'}>
        <Typography variant="h6">Классификатор</Typography>
        {admin && (
          <DropDownMenu
            popover={device === 'desktop' ? 'Добавить/Удалить' : ''}
            data={menuData}
            divider={[3, 6]}
            onClick={checkClickMenu}
          />
        )}
      </MuiDiv>
      <List className={'pageListContainer'}>
        {equipments.map(
          ({ equipment, id, ClassifierModels, TypicalMalfunctions }) => (
            <Equipments
              equipment={equipment}
              id={id}
              key={id}
              ClassifierModels={ClassifierModels}
              TypicalMalfunctions={TypicalMalfunctions}
            />
          ),
        )}
      </List>
    </Container>
  )
})
