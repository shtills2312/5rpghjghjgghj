import { PrismaClient, Role, TransactionType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@gta.local';
  const pass = process.env.ADMIN_PASSWORD || 'Admin12345!';
  const passwordHash = await bcrypt.hash(pass, 10);
  const admin = await prisma.user.upsert({
    where: { email },
    update: { role: Role.ADMIN, passwordHash },
    create: { email, passwordHash, role: Role.ADMIN },
  });

  const character = await prisma.character.upsert({
    where: { code: 'ADM001' },
    update: {},
    create: { code: 'ADM001', nickname: 'AdminCharacter', userId: admin.id, server: 'Downtown' },
  });

  await prisma.category.createMany({
    data: [
      { userId: admin.id, name: 'Зарплата', type: TransactionType.INCOME, color: '#22c55e' },
      { userId: admin.id, name: 'Штрафы', type: TransactionType.EXPENSE, color: '#ef4444' },
    ],
    skipDuplicates: true,
  });

  console.log(`Seed done. ADMIN: ${email} / ${pass}`);
}
main().finally(async () => prisma.$disconnect());
