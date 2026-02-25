import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin123!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@gta5rp.local' },
    update: {},
    create: { email: 'admin@gta5rp.local', passwordHash, role: Role.ADMIN }
  });
}

main().finally(async () => prisma.$disconnect());
