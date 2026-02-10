import { PrismaClient, Role } from '@prisma/client';
import argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await argon2.hash('Password123!');

  const owner = await prisma.user.upsert({
    where: { email: 'owner@proc0de.space' },
    update: {},
    create: { email: 'owner@proc0de.space', name: 'Owner User', passwordHash, role: Role.OWNER }
  });

  await prisma.user.upsert({
    where: { email: 'admin@proc0de.space' },
    update: {},
    create: { email: 'admin@proc0de.space', name: 'Admin User', passwordHash, role: Role.ADMIN }
  });

  await prisma.user.upsert({
    where: { email: 'member@proc0de.space' },
    update: {},
    create: { email: 'member@proc0de.space', name: 'Member User', passwordHash, role: Role.MEMBER }
  });

  const space = await prisma.space.create({
    data: { name: 'Proc0de HQ', ownerId: owner.id }
  });

  await prisma.floor.create({
    data: {
      spaceId: space.id,
      name: 'Main Floor',
      mapConfigJSON: {
        width: 1200,
        height: 800,
        rooms: [{ id: 'room-1', name: 'Focus Room', x: 100, y: 100, w: 240, h: 160 }]
      }
    }
  });

  await prisma.channel.createMany({
    data: [
      { name: 'general', spaceId: space.id, isDefault: true },
      { name: 'engineering', spaceId: space.id, isDefault: false }
    ]
  });
}

main()
  .catch(async (error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
