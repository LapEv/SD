import { Server } from 'http'
import { Socket } from 'socket.io'
import { io } from 'socket.io-client'

let socketIO: Socket

export const initSocket = (server: Server) => {
  socketIO = io(server) as unknown as Socket
  return socketIO
}

export const getIOSocket = () => {
  if (!socketIO) {
    throw new Error('Socket.io is not initialized')
  }
  return socketIO
}
