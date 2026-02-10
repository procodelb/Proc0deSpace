import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/user.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CreateSpaceDto } from './dto/create-space.dto.js';
import { SpacesService } from './spaces.service.js';

@Controller('/spaces')
@UseGuards(JwtAuthGuard)
export class SpacesController {
  constructor(private spacesService: SpacesService) {}

  @Get()
  list() {
    return this.spacesService.list();
  }

  @Post()
  create(@CurrentUser() user: { sub: string }, @Body() body: CreateSpaceDto) {
    return this.spacesService.create(user.sub, body);
  }
}
