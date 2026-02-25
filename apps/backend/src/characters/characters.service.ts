import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CharactersService {
  constructor(private prisma: PrismaService) {}
  create(userId: string, dto: any) { return this.prisma.character.create({ data: { ...dto, userId } }); }
  list(userId: string) { return this.prisma.character.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }); }
  async update(userId: string, id: string, dto: any) { await this.prisma.character.findFirstOrThrow({ where: { id, userId } }); return this.prisma.character.update({ where: { id }, data: dto }); }
  async delete(userId: string, id: string) { await this.prisma.character.findFirstOrThrow({ where: { id, userId } }); return this.prisma.character.delete({ where: { id } }); }
}
