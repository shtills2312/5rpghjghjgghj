import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class GoalsService {
  constructor(private prisma: PrismaService) {}
  create(characterId: string, dto: any) { return this.prisma.goal.create({ data: { ...dto, characterId } }); }
  list(characterId: string) { return this.prisma.goal.findMany({ where: { characterId } }); }
  update(id: string, dto: any) { return this.prisma.goal.update({ where: { id }, data: dto }); }
  delete(id: string) { return this.prisma.goal.delete({ where: { id } }); }
}
