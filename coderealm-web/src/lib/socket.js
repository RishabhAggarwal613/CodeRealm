/**
 * Socket.IO singleton client.
 */
import { io } from "socket.io-client";

let socket;

export function getSocket() {
  if (socket) return socket;
  const url = process.env.NEXT_PUBLIC_SOCKET_URL || undefined;
  socket = io(url, {
    autoConnect: false,
    transports: ["websocket"],
    withCredentials: true,
  });
  return socket;
}

export function connectSocket(auth = {}) {
  const s = getSocket();
  s.auth = auth;
  if (!s.connected) s.connect();
  return s;
}

export function disconnectSocket() {
  const s = getSocket();
  if (s && s.connected) s.disconnect();
}
