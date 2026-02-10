import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service.js';
import { CreateSpaceDto } from './dto/create-space.dto.js';

@Injectable()
export class SpacesService {
  constructor(private prisma: PrismaService) {}

  create(ownerId: string, input: CreateSpaceDto) {
    return this.prisma.space.create({ data: { name: input.name, ownerId } });
  }

  list() {
    return this.prisma.space.findMany({ include: { owner: true } });
  }
}
