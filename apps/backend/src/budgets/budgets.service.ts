import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BudgetsService {
  constructor(private prisma: PrismaService) {}
  create(userId: string, dto: any) { return this.prisma.budget.create({ data: { ...dto, userId } }); }
  list(userId: string) { return this.prisma.budget.findMany({ where: { userId }, include: { category: true } }); }
  async update(userId: string, id: string, dto: any) { await this.prisma.budget.findFirstOrThrow({ where: { id, userId } }); return this.prisma.budget.update({ where: { id }, data: dto }); }
  async delete(userId: string, id: string) { await this.prisma.budget.findFirstOrThrow({ where: { id, userId } }); return this.prisma.budget.delete({ where: { id } }); }
}
