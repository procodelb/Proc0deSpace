import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { SpacesController } from './spaces.controller.js';
import { SpacesService } from './spaces.service.js';

@Module({
  controllers: [SpacesController],
  providers: [SpacesService, PrismaService],
  exports: [SpacesService]
})
export class SpacesModule {}
