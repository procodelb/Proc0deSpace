import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';

@Injectable()
export class TrackingService {
  constructor(private prisma: PrismaService) {}

  async startPresenceSession(userId: string, spaceId: string) {
    return this.prisma.presenceSession.create({
      data: { userId, spaceId, startedAt: new Date() }
    });
  }

  async stopPresenceSession(sessionId: string, disconnectReason: string) {
    return this.prisma.presenceSession.update({
      where: { id: sessionId },
      data: { endedAt: new Date(), disconnectReason }
    });
  }

  async startScreenShareSession(userId: string, spaceId: string, callId?: string) {
    return this.prisma.screenShareSession.create({
      data: { userId, spaceId, callId, startedAt: new Date() }
    });
  }

  async stopScreenShareSession(sessionId: string) {
    return this.prisma.screenShareSession.update({
      where: { id: sessionId },
      data: { endedAt: new Date() }
    });
  }
}
