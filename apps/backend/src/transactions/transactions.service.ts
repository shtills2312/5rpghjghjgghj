import { Injectable } from '@nestjs/common';
import { Prisma, TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  create(characterId: string, dto: any) { return this.prisma.transaction.create({ data: { ...dto, characterId } }); }

  async list(characterId: string, q: any) {
    const where: Prisma.TransactionWhereInput = {
      characterId,
      isDeleted: q.includeDeleted === 'true' ? undefined : false,
      type: q.type,
      reasonText: q.search ? { contains: q.search, mode: 'insensitive' } : undefined,
      categoryId: q.categoryId,
      happenedAt: q.from || q.to ? { gte: q.from ? new Date(q.from) : undefined, lte: q.to ? new Date(q.to) : undefined } : undefined
    };
    const page = Number(q.page || 1), pageSize = Number(q.pageSize || 20);
    const [items, total] = await Promise.all([
      this.prisma.transaction.findMany({ where, orderBy: { happenedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
      this.prisma.transaction.count({ where })
    ]);
    return { items, total, page, pageSize };
  }

  async update(characterId: string, id: string, dto: any) {
    await this.prisma.transaction.findFirstOrThrow({ where: { id, characterId } });
    return this.prisma.transaction.update({ where: { id }, data: dto });
  }

  async softDelete(characterId: string, id: string) {
    await this.prisma.transaction.findFirstOrThrow({ where: { id, characterId } });
    return this.prisma.transaction.update({ where: { id }, data: { isDeleted: true } });
  }

  async restore(characterId: string, id: string) {
    await this.prisma.transaction.findFirstOrThrow({ where: { id, characterId } });
    return this.prisma.transaction.update({ where: { id }, data: { isDeleted: false } });
  }

  async summary(characterId: string) {
    const txs = await this.prisma.transaction.findMany({ where: { characterId, isDeleted: false }, select: { amount: true, type: true, happenedAt: true } });
    const now = new Date();
    const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startWeek = new Date(now); startWeek.setDate(now.getDate() - 7);
    const startMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sumSince = (d: Date) => txs.filter(t => t.happenedAt >= d).reduce((a, t) => a + (t.type === TransactionType.INCOME ? t.amount : -t.amount), 0);
    const balance = sumSince(new Date(0));
    return { balance, today: sumSince(startDay), week: sumSince(startWeek), month: sumSince(startMonth) };
  }

  async exportCsv(characterId: string) {
    const txs = await this.prisma.transaction.findMany({ where: { characterId, isDeleted: false } });
    return stringify(txs, { header: true });
  }

  async importCsv(characterId: string, csv: string) {
    const rows = parse(csv, { columns: true, skip_empty_lines: true });
    await this.prisma.transaction.createMany({
      data: rows.map((r: any) => ({
        characterId,
        type: r.type,
        amount: Number(r.amount),
        categoryId: r.categoryId || null,
        reasonText: r.reasonText || '',
        happenedAt: r.happenedAt ? new Date(r.happenedAt) : new Date()
      }))
    });
    return { imported: rows.length };
  }
}
