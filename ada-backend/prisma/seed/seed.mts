import { Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const TEST_PASSWORD = 'password';
const TEST_USERS = [
  {
    name: 'Mark Doe',
    email: 'test@lmesh.eu',
  },
  {
    name: 'John Doe',
    email: 'john.doe@yopmail.com',
    projects: [
      {
        id: '11111111-1111-4111-8111-111111111111',
        title: 'Premium SUV interior',
        description: 'Warm earth tones, matte leather, open-pore wood',
      },
      {
        id: '22222222-2222-4222-8222-222222222222',
        title: 'Electric city car',
        description: 'Fresh colours, recycled textiles, simple and light',
      },
    ],
  },
  {
    name: 'Alena Party',
    email: 'alena.party@yopmail.com',
    projects: [
      {
        id: '33333333-3333-4333-8333-333333333333',
        title: 'Sports coupe exterior',
        description: 'Deep metallic paint with dark satin details',
      },
    ],
  },
  { name: 'Van Dam', email: 'van.dam@yopmail.com' },
];

const logger = new Logger('Seed');
const prisma = new PrismaClient();

async function seed(): Promise<void> {
  for (const { projects, ...user } of TEST_USERS) {
    const password = await hash(TEST_PASSWORD, 10);

    const { id: userId } = await prisma.user.upsert({
      where: { email: user.email },
      create: { ...user, password },
      update: {},
    });

    if (projects) {
      for (const project of projects) {
        await prisma.project.upsert({
          where: { id: project.id },
          create: { ...project, ownerId: userId },
          update: {},
        });
      }
    }
  }
  logger.log(`${TEST_USERS.length} test users are ready`);
}

seed()
  .catch((error: unknown) => {
    logger.error('Seeding failed', error);
    process.exitCode = 1;
  })
  .finally(() => void prisma.$disconnect());
