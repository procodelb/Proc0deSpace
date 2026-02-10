import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { AnalyticsController } from './analytics.controller.js';
import { AnalyticsService } from './analytics.service.js';

@Module({
  controllers: [AnalyticsController],
  providers: [AnalyticsService, PrismaService],
  exports: [AnalyticsService]
})
export class AnalyticsModule {}
