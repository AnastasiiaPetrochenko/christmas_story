import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getSocket } from '@/lib/socket';
import { discoveryApi } from '@/api';
import { qk } from './queries';
import type { ActivityEvent, Comment } from '@/types/api';

/** Live activity feed: seeded from REST, then kept fresh through Socket.IO. */
export function useLiveActivity() {
  const qc = useQueryClient();
  const [online, setOnline] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [unseen, setUnseen] = useState(0);

  const query = useQuery({
    queryKey: qk.activity,
    queryFn: () => discoveryApi.activity(15).then((r) => r.items),
    staleTime: Infinity,
  });

  useEffect(() => {
    const socket = getSocket();
    const onActivity = (event: ActivityEvent) => {
      qc.setQueryData<ActivityEvent[]>(qk.activity, (old = []) =>
        [event, ...old.filter((e) => e.id !== event.id)].slice(0, 30),
      );
      setUnseen((n) => n + 1);
      if (event.type === 'post') {
        qc.invalidateQueries({ queryKey: ['posts'] });
        qc.invalidateQueries({ queryKey: qk.stats });
      }
    };
    const onPresence = (p: { online: number }) => setOnline(p.online);
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    socket.on('activity', onActivity);
    socket.on('presence', onPresence);
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    if (socket.connected) setConnected(true);
    return () => {
      socket.off('activity', onActivity);
      socket.off('presence', onPresence);
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, [qc]);

  return { events: query.data ?? [], isLoading: query.isLoading, online, connected, unseen, markSeen: () => setUnseen(0) };
}

/** Subscribes to live updates (likes, comments) for a single post. */
export function usePostRealtime(postId: string, handlers: {
  onUpdate: (p: { likeCount?: number; commentCount?: number }) => void;
  onComment: (c: Comment) => void;
  onCommentDeleted: (id: string) => void;
}) {
  useEffect(() => {
    if (!postId) return;
    const socket = getSocket();
    const watch = () => socket.emit('post:watch', postId);
    watch();
    socket.on('connect', watch);
    const onUpdated = (p: { postId: string; likeCount?: number; commentCount?: number }) =>
      p.postId === postId && handlers.onUpdate(p);
    const onAdded = (p: { postId: string; comment: Comment }) => p.postId === postId && handlers.onComment(p.comment);
    const onDeleted = (p: { postId: string; commentId: string }) => p.postId === postId && handlers.onCommentDeleted(p.commentId);
    socket.on('post:updated', onUpdated);
    socket.on('comment:added', onAdded);
    socket.on('comment:deleted', onDeleted);
    return () => {
      socket.emit('post:unwatch', postId);
      socket.off('connect', watch);
      socket.off('post:updated', onUpdated);
      socket.off('comment:added', onAdded);
      socket.off('comment:deleted', onDeleted);
    };
    // handlers are intentionally excluded: callers pass stable closures over query cache setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);
}
