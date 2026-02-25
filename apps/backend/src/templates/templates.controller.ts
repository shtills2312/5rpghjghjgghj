import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { TransactionType } from '@prisma/client';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { TemplatesService } from './templates.service';
class TemplateDto { @IsEnum(TransactionType) type!: TransactionType; @IsInt() @Min(1) amount!: number; @IsOptional() @IsString() categoryId?: string; @IsString() reasonText!: string; }
@ApiTags('templates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('templates')
export class TemplatesController {
  constructor(private service: TemplatesService) {}
  @Post(':characterId') create(@Param('characterId') c: string, @Body() dto: TemplateDto) { return this.service.create(c, dto); }
  @Get(':characterId') list(@Param('characterId') c: string) { return this.service.list(c); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: TemplateDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.delete(id); }
}
