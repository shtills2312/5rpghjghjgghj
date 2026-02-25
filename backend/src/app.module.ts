import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { PrismaService } from './prisma/prisma.service';
import { AuthModule } from './auth/auth.module';
import { CharactersController } from './characters/controller';
import { TransactionsController } from './transactions/controller';
import { CategoriesController } from './categories/controller';
import { BudgetsController } from './budgets/controller';
import { GoalsController } from './goals/controller';
import { TemplatesController } from './templates/controller';
import { AdminController } from './admin/controller';
import { RolesGuard } from './common/roles.guard';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]), AuthModule],
  controllers: [CharactersController, TransactionsController, CategoriesController, BudgetsController, GoalsController, TemplatesController, AdminController],
  providers: [PrismaService, { provide: APP_GUARD, useClass: ThrottlerGuard }, { provide: APP_GUARD, useClass: RolesGuard }],
})
export class AppModule {}
