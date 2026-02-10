import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { computeNeighbors, Position } from './engine/proximity.engine.js';
import { TrackingService } from '../tracking/tracking.service.js';

type ClientState = {
  userId: string;
  spaceId: string;
  floorId: string;
  position: { x: number; y: number };
  presenceSessionId: string;
  screenShareSessionId?: string;
  neighbors: Set<string>;
};

@WebSocketGateway({ cors: true, namespace: '/realtime' })
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private state = new Map<string, ClientState>();
  private disconnectTimers = new Map<string, NodeJS.Timeout>();

  constructor(private trackingService: TrackingService) {}

  handleConnection(_client: Socket) {
    // authenticated via join payload for MVP
  }

  async handleDisconnect(client: Socket) {
    const state = this.state.get(client.id);
    if (!state) return;

    const timer = setTimeout(async () => {
      await this.trackingService.stopPresenceSession(state.presenceSessionId, 'socket_disconnect_timeout');
      this.state.delete(client.id);
      this.disconnectTimers.delete(client.id);
      this.recomputeNeighbors(state.floorId);
    }, 10_000);

    this.disconnectTimers.set(client.id, timer);
  }

  @SubscribeMessage('presence:join')
  async onJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() body: { userId: string; spaceId: string; floorId: string; x?: number; y?: number }
  ) {
    const timer = this.disconnectTimers.get(client.id);
    if (timer) {
      clearTimeout(timer);
      this.disconnectTimers.delete(client.id);
    }
    const session = await this.trackingService.startPresenceSession(body.userId, body.spaceId);
    this.state.set(client.id, {
      userId: body.userId,
      spaceId: body.spaceId,
      floorId: body.floorId,
      position: { x: body.x ?? 0, y: body.y ?? 0 },
      presenceSessionId: session.id,
      neighbors: new Set()
    });

    this.server.emit('presence:joined', { userId: body.userId, floorId: body.floorId });
    this.recomputeNeighbors(body.floorId);
  }

  @SubscribeMessage('presence:leave')
  async onLeave(@ConnectedSocket() client: Socket) {
    const state = this.state.get(client.id);
    if (!state) return;
    await this.trackingService.stopPresenceSession(state.presenceSessionId, 'manual_leave');
    this.state.delete(client.id);
    this.recomputeNeighbors(state.floorId);
  }

  @SubscribeMessage('move:update')
  onMove(@ConnectedSocket() client: Socket, @MessageBody() body: { x: number; y: number; floorId: string }) {
    const state = this.state.get(client.id);
    if (!state) return;
    state.position = { x: body.x, y: body.y };
    state.floorId = body.floorId;
    this.server.emit('move:update', { userId: state.userId, ...body });
    this.recomputeNeighbors(body.floorId);
  }

  @SubscribeMessage('screenshare:start')
  async onScreenShareStart(@ConnectedSocket() client: Socket, @MessageBody() body: { callId?: string }) {
    const state = this.state.get(client.id);
    if (!state || state.screenShareSessionId) return;

    const session = await this.trackingService.startScreenShareSession(state.userId, state.spaceId, body.callId);
    state.screenShareSessionId = session.id;
    this.server.emit('screenshare:started', { userId: state.userId, callId: body.callId });
  }

  @SubscribeMessage('screenshare:stop')
  async onScreenShareStop(@ConnectedSocket() client: Socket, _body: { callId?: string }) {
    const state = this.state.get(client.id);
    if (!state?.screenShareSessionId) return;

    await this.trackingService.stopScreenShareSession(state.screenShareSessionId);
    state.screenShareSessionId = undefined;
    this.server.emit('screenshare:stopped', { userId: state.userId });
  }

  @SubscribeMessage('chat:send')
  onChatSend(
    @ConnectedSocket() client: Socket,
    @MessageBody() body: { scope: 'nearby' | 'channel' | 'dm'; message: string }
  ) {
    const state = this.state.get(client.id);
    if (!state) return;
    this.server.emit('chat:message', { senderId: state.userId, ...body, createdAt: new Date().toISOString() });
  }

  private recomputeNeighbors(floorId: string) {
    const positions: Position[] = [];
    const clients = [...this.state.entries()].filter(([, s]) => s.floorId === floorId);
    for (const [, s] of clients) {
      positions.push({ userId: s.userId, x: s.position.x, y: s.position.y, floorId: s.floorId });
    }

    const neighbors = computeNeighbors(positions, 120);

    for (const [socketId, s] of clients) {
      const next = neighbors.get(s.userId) ?? new Set<string>();
      const joined = [...next].filter((id) => !s.neighbors.has(id));
      const left = [...s.neighbors].filter((id) => !next.has(id));
      s.neighbors = next;

      if (joined.length) {
        this.server.to(socketId).emit('call:proximity_join', { peerIds: joined });
      }
      if (left.length) {
        this.server.to(socketId).emit('call:proximity_leave', { peerIds: left });
      }
    }
  }
}
