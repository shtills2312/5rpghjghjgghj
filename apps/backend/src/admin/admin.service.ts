import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}
  users() { return this.prisma.user.findMany({ select: { id: true, email: true, role: true, isBanned: true, createdAt: true } }); }
  characters() { return this.prisma.character.findMany({ include: { user: { select: { email: true } } } }); }
  transactions() { return this.prisma.transaction.findMany({ include: { character: true, category: true } }); }
  async ban(id: string, isBanned: boolean) { return this.prisma.user.update({ where: { id }, data: { isBanned } }); }
  async metrics() {
    const [users, txs] = await Promise.all([
      this.prisma.user.count({ where: { isBanned: false } }),
      this.prisma.transaction.count({ where: { isDeleted: false } })
    ]);
    return { activeUsers: users, activeTransactions: txs };
  }
}
