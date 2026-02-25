import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { IsInt, IsString, Min } from 'class-validator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { GoalsService } from './goals.service';
class GoalDto { @IsString() title!: string; @IsInt() @Min(1) targetAmount!: number; }
@ApiTags('goals')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('goals')
export class GoalsController {
  constructor(private service: GoalsService) {}
  @Post(':characterId') create(@Param('characterId') c: string, @Body() dto: GoalDto) { return this.service.create(c, dto); }
  @Get(':characterId') list(@Param('characterId') c: string) { return this.service.list(c); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: GoalDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.delete(id); }
}
