import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Res, UseGuards } from '@nestjs/common';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { TransactionType } from '@prisma/client';
import { Response } from 'express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { TransactionsService } from './transactions.service';

class TxDto { @IsEnum(TransactionType) type!: TransactionType; @IsInt() @Min(1) amount!: number; @IsOptional() @IsString() categoryId?: string; @IsString() reasonText!: string; @IsOptional() @IsDateString() happenedAt?: string; }

@ApiTags('transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private service: TransactionsService) {}
  @Post(':characterId') create(@Param('characterId') characterId: string, @Body() dto: TxDto) { return this.service.create(characterId, dto); }
  @Get(':characterId') list(@Param('characterId') characterId: string, @Query() query: any) { return this.service.list(characterId, query); }
  @Get(':characterId/summary') summary(@Param('characterId') characterId: string) { return this.service.summary(characterId); }
  @Patch(':characterId/:id') update(@Param('characterId') characterId: string, @Param('id') id: string, @Body() dto: TxDto) { return this.service.update(characterId, id, dto); }
  @Delete(':characterId/:id') remove(@Param('characterId') characterId: string, @Param('id') id: string) { return this.service.softDelete(characterId, id); }
  @Post(':characterId/:id/restore') restore(@Param('characterId') characterId: string, @Param('id') id: string) { return this.service.restore(characterId, id); }
  @Get(':characterId/export/csv') async export(@Param('characterId') characterId: string, @Res() res: Response) { const csv = await this.service.exportCsv(characterId); res.setHeader('Content-Type', 'text/csv'); res.send(csv); }
  @Post(':characterId/import/csv') import(@Param('characterId') characterId: string, @Body('csv') csv: string) { return this.service.importCsv(characterId, csv); }
}
