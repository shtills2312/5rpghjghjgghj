import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}
  create(userId: string, dto: any) { return this.prisma.category.create({ data: { ...dto, userId } }); }
  list(userId: string) { return this.prisma.category.findMany({ where: { userId } }); }
  async update(userId: string, id: string, dto: any) {
    await this.prisma.category.findFirstOrThrow({ where: { id, userId } });
    return this.prisma.category.update({ where: { id }, data: dto });
  }
  async delete(userId: string, id: string) {
    await this.prisma.category.findFirstOrThrow({ where: { id, userId } });
    return this.prisma.category.delete({ where: { id } });
  }
}
