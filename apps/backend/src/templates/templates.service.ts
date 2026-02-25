import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}
  create(characterId: string, dto: any) { return this.prisma.template.create({ data: { ...dto, characterId } }); }
  list(characterId: string) { return this.prisma.template.findMany({ where: { characterId } }); }
  update(id: string, dto: any) { return this.prisma.template.update({ where: { id }, data: dto }); }
  delete(id: string) { return this.prisma.template.delete({ where: { id } }); }
}
