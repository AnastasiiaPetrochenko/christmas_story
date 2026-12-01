import { io, type Socket } from 'socket.io-client';
import { useAuthStore } from '@/stores/auth';

let socket: Socket | null = null;

/** Lazily-created singleton Socket.IO connection (same origin, proxied in dev). */
export function getSocket(): Socket {
  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL ?? undefined, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      auth: (cb) => cb({ token: useAuthStore.getState().token }),
    });
  }
  return socket;
}

// Reconnect with the new identity when the user logs in or out.
useAuthStore.subscribe((state, prev) => {
  if (socket && state.token !== prev.token) {
    socket.disconnect().connect();
  }
});
