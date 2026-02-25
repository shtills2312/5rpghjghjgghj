import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { AdminService } from './admin.service';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private service: AdminService) {}
  @Get('users') users() { return this.service.users(); }
  @Get('characters') characters() { return this.service.characters(); }
  @Get('transactions') transactions() { return this.service.transactions(); }
  @Patch('users/:id/ban') ban(@Param('id') id: string, @Body('isBanned') isBanned: boolean) { return this.service.ban(id, isBanned); }
  @Get('metrics') metrics() { return this.service.metrics(); }
}
