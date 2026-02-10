import { Module } from '@nestjs/common';
import { TrackingModule } from '../tracking/tracking.module.js';
import { RealtimeGateway } from './realtime.gateway.js';

@Module({
  imports: [TrackingModule],
  providers: [RealtimeGateway]
})
export class RealtimeModule {}
