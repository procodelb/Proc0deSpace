import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { TrackingService } from './tracking.service.js';

@Module({
  providers: [TrackingService, PrismaService],
  exports: [TrackingService]
})
export class TrackingModule {}
