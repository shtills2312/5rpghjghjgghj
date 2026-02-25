import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TransactionType } from '@prisma/client';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { CategoriesService } from './categories.service';

class CategoryDto { @IsString() name!: string; @IsEnum(TransactionType) type!: TransactionType; @IsOptional() @IsString() color?: string; }

@ApiTags('categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private service: CategoriesService) {}
  @Post() create(@CurrentUser() u: any, @Body() dto: CategoryDto) { return this.service.create(u.sub, dto); }
  @Get() list(@CurrentUser() u: any) { return this.service.list(u.sub); }
  @Patch(':id') update(@CurrentUser() u: any, @Param('id') id: string, @Body() dto: CategoryDto) { return this.service.update(u.sub, id, dto); }
  @Delete(':id') remove(@CurrentUser() u: any, @Param('id') id: string) { return this.service.delete(u.sub, id); }
}
