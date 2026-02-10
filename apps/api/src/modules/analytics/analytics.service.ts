import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { secondsWithinDay } from './aggregation.js';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getAnalytics(spaceId: string, dateISO: string, range: 'day' | 'week') {
    const start = new Date(dateISO);
    start.setHours(0, 0, 0, 0);
    const days = range === 'week' ? 7 : 1;

    const rows = [];
    for (let i = 0; i < days; i += 1) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);

      const presence = await this.prisma.presenceSession.findMany({
        where: { spaceId, startedAt: { lt: new Date(day.getTime() + 86_400_000) } },
        include: { user: true }
      });
      const share = await this.prisma.screenShareSession.findMany({
        where: { spaceId, startedAt: { lt: new Date(day.getTime() + 86_400_000) } },
        include: { user: true }
      });

      const users = new Map<string, { userId: string; email: string; presence: number; share: number }>();

      for (const p of presence) {
        const key = p.userId;
        const existing = users.get(key) ?? { userId: key, email: p.user.email, presence: 0, share: 0 };
        existing.presence += secondsWithinDay(day, [{ startedAt: p.startedAt, endedAt: p.endedAt }]);
        users.set(key, existing);
      }

      for (const s of share) {
        const key = s.userId;
        const existing = users.get(key) ?? { userId: key, email: s.user.email, presence: 0, share: 0 };
        existing.share += secondsWithinDay(day, [{ startedAt: s.startedAt, endedAt: s.endedAt }]);
        users.set(key, existing);
      }

      rows.push({
        date: day.toISOString().slice(0, 10),
        users: [...users.values()]
      });
    }

    return { range, rows, updatedAt: new Date().toISOString() };
  }
}
