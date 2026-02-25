import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { IsOptional, IsString } from 'class-validator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { CharactersService } from './characters.service';

class CharacterDto { @IsString() nickname!: string; @IsString() code!: string; @IsOptional() @IsString() server?: string; }

@ApiTags('characters')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('characters')
export class CharactersController {
  constructor(private service: CharactersService) {}
  @Post() create(@CurrentUser() u: any, @Body() dto: CharacterDto) { return this.service.create(u.sub, dto); }
  @Get() list(@CurrentUser() u: any) { return this.service.list(u.sub); }
  @Patch(':id') update(@CurrentUser() u: any, @Param('id') id: string, @Body() dto: CharacterDto) { return this.service.update(u.sub, id, dto); }
  @Delete(':id') remove(@CurrentUser() u: any, @Param('id') id: string) { return this.service.delete(u.sub, id); }
}
