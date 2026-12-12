import { memo, useEffect, useRef } from 'react'
import { useAuth, useFiles, useClients } from 'hooks/index.hooks'
import { MuiDiv } from 'components/index.components'
import { MainContainer } from './Components/MainContainer/MainContainer'
import { Outlet } from 'react-router-dom'
import { FilesData } from 'store/slices/files/interfaces'

export const MainLayout = memo(() => {
  const [{ user, avatar }] = useAuth()
  const [, { getAvatar, getAvatarByClientId }] = useFiles()
  const [{ avatarClient }] = useClients()
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (user.status === 'client') {
      if (avatarClient && avatarClient.length) return
      getAvatarByClientId(user.id as string)
    }
    if (user.status === 'employee') {
      if (avatar.length) return
      const file = (user?.Files as FilesData[]) ?? []
      if (!file.length) return
      const pathfile = file[0].path
      getAvatar(pathfile)
    }
  }, [user])

  return (
    <>
      {user && user.status ? (
        <MainContainer boxRef={boxRef} />
      ) : (
        <MuiDiv ref={boxRef} className="mainContainerClose">
          <Outlet />
        </MuiDiv>
      )}
    </>
  )
})
