import { Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}
  @Get('users') users() { return this.prisma.user.findMany(); }
  @Get('characters') characters() { return this.prisma.character.findMany(); }
  @Get('transactions') transactions() { return this.prisma.transaction.findMany(); }
  @Patch('users/:id/ban') ban(@Param('id') id: string) { return this.prisma.user.update({ where: { id }, data: { isBanned: true } }); }
  @Patch('users/:id/unban') unban(@Param('id') id: string) { return this.prisma.user.update({ where: { id }, data: { isBanned: false } }); }
  @Get('metrics')
  async metrics() {
    const [users, characters, transactions] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.character.count(),
      this.prisma.transaction.count(),
    ]);
    return { users, characters, transactions };
  }
}
