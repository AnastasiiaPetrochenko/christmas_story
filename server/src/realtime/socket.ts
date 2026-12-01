import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import { env } from '../config/env.js';
import { verifyToken } from '../lib/jwt.js';
import { logger } from '../lib/logger.js';

export type ActivityType = 'post' | 'comment' | 'like' | 'join';

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  createdAt: string;
  actor: { username: string; displayName: string; avatarUrl: string | null };
  country?: { slug: string; name: string; iso2: string } | null;
  post?: { id: string; title: string } | null;
  message: string;
}

let io: Server | null = null;

/** Count of distinct connected sockets (anonymous visitors included). */
function broadcastPresence() {
  if (!io) return;
  io.emit('presence', { online: io.engine.clientsCount });
}

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: env.clientOrigins, credentials: true },
    path: '/socket.io',
  });

  io.on('connection', (socket) => {
    const token = typeof socket.handshake.auth?.token === 'string' ? socket.handshake.auth.token : null;
    const user = token ? verifyToken(token) : null;
    if (user) {
      socket.data.user = user;
      // Private room for per-user notifications (Secret Santa, …).
      void socket.join(`user:${user.id}`);
    }

    broadcastPresence();

    // Clients viewing a post join its room to receive live like/comment updates.
    socket.on('post:watch', (postId: unknown) => {
      if (typeof postId === 'string' && postId.length < 64) socket.join(`post:${postId}`);
    });
    socket.on('post:unwatch', (postId: unknown) => {
      if (typeof postId === 'string') socket.leave(`post:${postId}`);
    });

    socket.on('disconnect', () => broadcastPresence());
  });

  logger.info('Socket.IO initialised');
  return io;
}

export const realtime = {
  /** Sends an event to every open tab of one user. */
  toUser(userId: string, event: string, payload: unknown) {
    io?.to(`user:${userId}`).emit(event, payload);
  },
  activity(event: ActivityEvent) {
    io?.emit('activity', event);
  },
  postUpdated(postId: string, payload: { likeCount?: number; commentCount?: number }) {
    io?.to(`post:${postId}`).emit('post:updated', { postId, ...payload });
  },
  commentAdded(postId: string, comment: unknown) {
    io?.to(`post:${postId}`).emit('comment:added', { postId, comment });
  },
  commentDeleted(postId: string, commentId: string) {
    io?.to(`post:${postId}`).emit('comment:deleted', { postId, commentId });
  },
};
