import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { IsEnum, IsInt, IsString, Min } from 'class-validator';
import { BudgetPeriod } from '@prisma/client';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { BudgetsService } from './budgets.service';
class BudgetDto { @IsString() categoryId!: string; @IsInt() @Min(1) limitAmount!: number; @IsEnum(BudgetPeriod) period!: BudgetPeriod; }
@ApiTags('budgets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('budgets')
export class BudgetsController {
  constructor(private service: BudgetsService) {}
  @Post() create(@CurrentUser() u: any, @Body() dto: BudgetDto) { return this.service.create(u.sub, dto); }
  @Get() list(@CurrentUser() u: any) { return this.service.list(u.sub); }
  @Patch(':id') update(@CurrentUser() u: any, @Param('id') id: string, @Body() dto: BudgetDto) { return this.service.update(u.sub, id, dto); }
  @Delete(':id') remove(@CurrentUser() u: any, @Param('id') id: string) { return this.service.delete(u.sub, id); }
}
