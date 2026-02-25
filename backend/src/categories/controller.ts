import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() list(@Req() req: any) { return this.prisma.category.findMany({ where: { userId: req.user.sub } }); }
  @Post() create(@Req() req: any, @Body() body: any) { return this.prisma.category.create({ data: { ...body, userId: req.user.sub } }); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.prisma.category.update({ where: { id }, data: body }); }
  @Delete(':id') remove(@Param('id') id: string) { return this.prisma.category.delete({ where: { id } }); }
}
