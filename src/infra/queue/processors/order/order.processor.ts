import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { OrdersRepository } from '@/domain/repositories/orders.repository';
import { ProductsRepository } from '@/domain/repositories/products.repository';
import { DailySequencesRepository } from '@/domain/repositories/daily-sequences.repository';
import { CreateOrderUseCaseRequest } from '@/domain/use-cases/orders/create-order.use-case';
import { ProductNotFoundError } from '@/domain/value-objects/errors';
import {
  OrderORM,
  OrderStatus,
} from '@/infra/database/typeorm/entities/OrderORM';
import { OrderItemORM } from '@/infra/database/typeorm/entities/OrderItemORM';
import { OrderJobName } from '@/domain/queue';

@Injectable()
@Processor('orders')
export class OrderProcessor extends WorkerHost {
  private readonly logger = new Logger(OrderProcessor.name);

  constructor(
    private ordersRepository: OrdersRepository,
    private productsRepository: ProductsRepository,
    private dailySequencesRepository: DailySequencesRepository,
  ) {
    super();
  }

  async process(job: Job<CreateOrderUseCaseRequest>): Promise<any> {
    try {
      this.logger.log(`Processing order job ${job.id}`);
      const handlers = {
        [OrderJobName.CREATE]: this.createOrder.bind(this),
      };

      const handler = handlers[job.name];
      if (!handler) throw new Error(`No handler found for job: ${job.name}`);

      return handler(job);
    } catch (error) {
      this.logger.error(
        `Failed to process order job ${job.id}: ${error.message}`,
      );
      throw error;
    }
  }

  private async createOrder(job: Job<CreateOrderUseCaseRequest>): Promise<any> {
    const { data } = job;
    this.logger.log(`Processing create order job ${job.id}`);
    let totalAmount = 0;
    const orderItems: OrderItemORM[] = [];

    // Refatorar com Promise.all
    for (const item of data.items) {
      const product = await this.productsRepository.findById(item.productId);
      if (!product) {
        throw new ProductNotFoundError(item.productId);
      }

      const unitPrice = Number(product.price);
      const totalPrice = unitPrice * item.quantity;
      totalAmount += totalPrice;

      orderItems.push(
        new OrderItemORM({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice,
          totalPrice,
          notes: item.notes,
        }),
      );
    }

    const date = new Date().toISOString().split('T')[0];
    const sequentialNumber =
      await this.dailySequencesRepository.getNextNumber(date);

    const order = new OrderORM({
      sequentialNumber,
      customerId: data.customerId,
      createdById: data.createdById,
      orderType: data.orderType,
      status: OrderStatus.CREATED,
      totalAmount,
      notes: data.notes,
      items: orderItems,
    });

    const savedOrder = await this.ordersRepository.store(order);
    this.logger.log(
      `Order ${savedOrder.id} created successfully with sequential number ${sequentialNumber}`,
    );
    return { orderId: savedOrder.id };
  }
}
