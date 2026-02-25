import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@ApiTags('characters')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('characters')
export class CharactersController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() list(@Req() req: any) { return this.prisma.character.findMany({ where: { userId: req.user.sub } }); }
  @Post() create(@Req() req: any, @Body() body: any) { return this.prisma.character.create({ data: { ...body, userId: req.user.sub } }); }
  @Patch(':id') update(@Param('id') id: string, @Req() req: any, @Body() body: any) { return this.prisma.character.update({ where: { id, userId: req.user.sub }, data: body }); }
  @Delete(':id') remove(@Param('id') id: string, @Req() req: any) { return this.prisma.character.delete({ where: { id, userId: req.user.sub } }); }
}
