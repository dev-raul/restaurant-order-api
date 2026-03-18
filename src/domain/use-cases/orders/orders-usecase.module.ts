import { Module } from '@nestjs/common';
import { DatabaseModule } from '@/infra/database/database.module';
import { BullModule } from '@nestjs/bullmq';
import { CreateOrderUseCase } from './create-order.use-case';

@Module({
  imports: [
    DatabaseModule,
    BullModule.registerQueue({
      name: 'orders',
    }),
  ],
  providers: [CreateOrderUseCase],
  exports: [CreateOrderUseCase, BullModule],
})
export class OrdersUseCaseModule {}
