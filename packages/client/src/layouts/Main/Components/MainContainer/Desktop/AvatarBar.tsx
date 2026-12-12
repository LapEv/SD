import { AvatarBox } from 'components/index.components'
import { useAuth, useClients } from 'hooks/index.hooks'
import { memo } from 'react'
import { Avatar, AvatarClient } from 'components/SVGIcons'
import { SideBarProps } from 'layouts/Main/interfaces'

export const AvatarBar = memo(({ open }: SideBarProps) => {
  const [{ user, avatar }] = useAuth()
  const [{ avatarClient }] = useClients()

  if (user.status === 'client') {
    if (avatarClient && avatarClient.length) {
      return (
        <AvatarBox
          src={
            `${avatarClient.length ? JSON.parse(avatarClient).data : ''}` as string
          }
          sx={{
            width: open ? 100 : 45,
            height: open ? 100 : 45,
            borderRadius: 50,
          }}
        />
      )
    }

    return (
      <AvatarClient
        sx={{ width: open ? 70 : 35, height: open ? 100 : 45 }}
        open={open}
      />
    )
  }

  if (user.status === 'employee') {
    if (avatar && avatar.length) {
      return (
        <AvatarBox
          src={`${avatar.length ? JSON.parse(avatar).data : ''}` as string}
          sx={{
            width: open ? 100 : 45,
            height: open ? 100 : 45,
            borderRadius: 50,
          }}
        />
      )
    }
    return (
      <Avatar
        sx={{ width: open ? 70 : 35, height: open ? 100 : 45 }}
        open={open}
      />
    )
  }

  return (
    <Avatar
      sx={{ width: open ? 70 : 35, height: open ? 100 : 45 }}
      open={open}
    />
  )
})
