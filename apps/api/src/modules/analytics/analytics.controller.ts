import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { AnalyticsService } from './analytics.service.js';

@Controller('/analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get()
  get(
    @Query('spaceId') spaceId: string,
    @Query('date') date: string,
    @Query('range') range: 'day' | 'week' = 'day'
  ) {
    return this.analyticsService.getAnalytics(spaceId, date, range);
  }
}
