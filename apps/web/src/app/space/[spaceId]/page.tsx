'use client';

import { useEffect, useMemo, useState } from 'react';
import { ConsentModal } from '@/components/consent-modal';
import { socket } from '@/lib/socket';

type Avatar = { userId: string; x: number; y: number; floorId: string };

export default function SpacePage({ params }: { params: { spaceId: string } }) {
  const [consented, setConsented] = useState(false);
  const [me, setMe] = useState({ userId: 'demo-user', x: 120, y: 120, floorId: 'main' });
  const [avatars, setAvatars] = useState<Avatar[]>([]);
  const [nearbyPeers, setNearbyPeers] = useState<string[]>([]);

  useEffect(() => {
    if (!consented) return;

    socket.connect();
    socket.emit('presence:join', { userId: me.userId, spaceId: params.spaceId, floorId: me.floorId, x: me.x, y: me.y });

    socket.on('move:update', (payload: Avatar) => {
      setAvatars((prev) => [...prev.filter((a) => a.userId !== payload.userId), payload]);
    });
    socket.on('call:proximity_join', (payload: { peerIds: string[] }) => setNearbyPeers(payload.peerIds));
    socket.on('call:proximity_leave', () => setNearbyPeers([]));

    return () => {
      socket.emit('presence:leave');
      socket.disconnect();
    };
  }, [consented, me.floorId, me.userId, me.x, me.y, params.spaceId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!consented) return;
      const delta = 20;
      setMe((prev) => {
        const next = {
          ...prev,
          x: event.key === 'ArrowRight' ? prev.x + delta : event.key === 'ArrowLeft' ? prev.x - delta : prev.x,
          y: event.key === 'ArrowDown' ? prev.y + delta : event.key === 'ArrowUp' ? prev.y - delta : prev.y
        };
        socket.emit('move:update', { x: next.x, y: next.y, floorId: next.floorId });
        return next;
      });
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [consented]);

  const allAvatars = useMemo(() => [...avatars.filter((a) => a.userId !== me.userId), me], [avatars, me]);

  return (
    <main className="flex min-h-screen">
      {!consented ? <ConsentModal onAccept={() => setConsented(true)} /> : null}
      <section className="relative m-6 h-[720px] w-[70%] rounded border border-slate-700 bg-slate-900">
        {allAvatars.map((avatar) => (
          <div
            key={avatar.userId}
            className={`absolute h-8 w-8 rounded-full ${avatar.userId === me.userId ? 'bg-emerald-400' : 'bg-indigo-400'}`}
            style={{ transform: `translate(${avatar.x}px, ${avatar.y}px)` }}
          />
        ))}
      </section>
      <aside className="w-[30%] space-y-4 p-6">
        <h2 className="text-lg font-semibold">Call Panel (WebRTC provider stub)</h2>
        <p className="text-sm text-slate-300">Nearby peers: {nearbyPeers.join(', ') || 'none'}</p>
        <button
          className="rounded bg-indigo-500 px-3 py-2"
          onClick={() => socket.emit('screenshare:start', { callId: 'stub-call' })}
        >
          Start Screen Share
        </button>
        <button
          className="ml-2 rounded border border-slate-600 px-3 py-2"
          onClick={() => socket.emit('screenshare:stop', { callId: 'stub-call' })}
        >
          Stop Screen Share
        </button>
        <div className="rounded border border-slate-700 p-3 text-sm text-slate-300">
          Privacy note: Proc0deSpace never records audio/video streams. Only event metadata for presence and screen-share durations are stored.
        </div>
      </aside>
    </main>
  );
}
