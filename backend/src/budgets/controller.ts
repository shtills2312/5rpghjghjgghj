import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('budgets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('budgets')
export class BudgetsController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() list(@Req() req: any) { return this.prisma.budget.findMany({ where: { userId: req.user.sub } }); }
  @Post() create(@Req() req: any, @Body() body: any) { return this.prisma.budget.create({ data: { ...body, userId: req.user.sub } }); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.prisma.budget.update({ where: { id }, data: body }); }
  @Delete(':id') remove(@Param('id') id: string) { return this.prisma.budget.delete({ where: { id } }); }
}
