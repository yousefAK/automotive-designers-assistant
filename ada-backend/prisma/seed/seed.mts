import { Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const TEST_PASSWORD = 'test_password';
const TEST_USERS = [
  { name: 'John Doe', email: 'john.doe@yopmail.com' },
  { name: 'Alena Party', email: 'alena.party@yopmail.com' },
  { name: 'Van Dam', email: 'van.dam@yopmail.com' },
];

const logger = new Logger('Seed');
const prisma = new PrismaClient();

async function seed(): Promise<void> {
  for (const user of TEST_USERS) {
    const password = await hash(TEST_PASSWORD, 10);

    await prisma.user.upsert({
      where: { email: user.email },
      create: { ...user, password },
      update: {},
    });
  }
  logger.log(`${TEST_USERS.length} test users are ready`);
}

seed()
  .catch((error: unknown) => {
    logger.error('Seeding failed', error);
    process.exitCode = 1;
  })
  .finally(() => void prisma.$disconnect());
