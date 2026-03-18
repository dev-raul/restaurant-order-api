import { Queue } from 'bullmq';
import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { OrderJobName } from '@/domain/queue';
import { OrderType } from '@/infra/database/typeorm/entities/OrderORM';

export type CreateOrderUseCaseRequest = {
  customerId?: number;
  createdById: number;
  orderType: OrderType;
  notes?: string;
  items: {
    productId: string;
    quantity: number;
    notes?: string;
  }[];
};

@Injectable()
export class CreateOrderUseCase {
  constructor(@InjectQueue('orders') private orderQueue: Queue) {}

  async execute(
    request: CreateOrderUseCaseRequest,
  ): Promise<{ jobId: string }> {
    const job = await this.orderQueue.add(OrderJobName.CREATE, request, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
    });

    return { jobId: job.id as string };
  }
}
