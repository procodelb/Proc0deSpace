import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AnalyticsModule } from './analytics/analytics.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ChatModule } from './chat/chat.module.js';
import { PrismaService } from './common/prisma.service.js';
import { RealtimeModule } from './realtime/realtime.module.js';
import { SpacesModule } from './spaces/spaces.module.js';
import { TrackingModule } from './tracking/tracking.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET ?? 'dev-secret',
      signOptions: { expiresIn: '1d' }
    }),
    AuthModule,
    UsersModule,
    SpacesModule,
    RealtimeModule,
    TrackingModule,
    AnalyticsModule,
    ChatModule
  ],
  providers: [PrismaService]
})
export class AppModule {}
