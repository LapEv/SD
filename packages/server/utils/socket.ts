import * as http from 'http'
import { Socket, Server } from 'socket.io'

let socketIO: Socket

export const initSocket = (server: http.Server) => {
  socketIO = new Server(server) as unknown as Socket
  return socketIO
}

export const getIOSocket = () => {
  if (!socketIO) {
    throw new Error('Socket.io is not initialized')
  }
  return socketIO
}
