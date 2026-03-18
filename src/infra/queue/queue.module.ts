import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { REDIS_CONFIG } from '@/config/redis';
import { DatabaseModule } from '@/infra/database/database.module';
import { OrderProcessor } from './processors/order/order.processor';

@Module({
  imports: [
    DatabaseModule,
    BullModule.forRoot({
      connection: {
        host: REDIS_CONFIG.host,
        port: REDIS_CONFIG.port,
      },
    }),
    BullModule.registerQueue({
      name: 'orders',
    }),
  ],
  providers: [OrderProcessor],
  exports: [BullModule],
})
export class QueueModule {}
