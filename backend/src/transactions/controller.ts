import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Prisma, TransactionType } from '@prisma/client';
import { Response } from 'express';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list(@Req() req: any, @Query() q: any) {
    const where: Prisma.TransactionWhereInput = {
      character: { userId: req.user.sub },
      isDeleted: q.withDeleted ? undefined : false,
      type: q.type as TransactionType | undefined,
    };
    const page = Number(q.page || 1); const limit = Number(q.limit || 20);
    const [items, total] = await Promise.all([
      this.prisma.transaction.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { happenedAt: 'desc' } }),
      this.prisma.transaction.count({ where }),
    ]);
    return { items, total, page, limit };
  }

  @Post() create(@Body() body: any) { return this.prisma.transaction.create({ data: body }); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.prisma.transaction.update({ where: { id }, data: body }); }
  @Delete(':id') softDelete(@Param('id') id: string) { return this.prisma.transaction.update({ where: { id }, data: { isDeleted: true } }); }
  @Post(':id/restore') restore(@Param('id') id: string) { return this.prisma.transaction.update({ where: { id }, data: { isDeleted: false } }); }

  @Get('export/csv')
  async exportCsv(@Req() req: any, @Res() res: Response) {
    const rows = await this.prisma.transaction.findMany({ where: { character: { userId: req.user.sub }, isDeleted: false } });
    const csv = ['id,type,amount,reasonText,happenedAt', ...rows.map((r) => `${r.id},${r.type},${r.amount},${(r.reasonText||'').replaceAll(',', ' ')},${r.happenedAt.toISOString()}`)].join('\n');
    res.header('Content-Type', 'text/csv');
    res.send(csv);
  }

  @Post('import/csv')
  async importCsv(@Body() body: { characterId: string; csv: string }) {
    const lines = body.csv.split('\n').slice(1).filter(Boolean);
    for (const l of lines) {
      const [_, type, amount, reasonText, happenedAt] = l.split(',');
      await this.prisma.transaction.create({ data: { characterId: body.characterId, type: type as any, amount: Number(amount), reasonText, happenedAt: new Date(happenedAt) } });
    }
    return { imported: lines.length };
  }
}
