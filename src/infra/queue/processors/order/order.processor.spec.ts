import { mock, MockProxy } from 'jest-mock-extended';
import { Job } from 'bullmq';
import { OrderProcessor } from './order.processor';
import { OrdersRepository } from '@/domain/repositories/orders.repository';
import { ProductsRepository } from '@/domain/repositories/products.repository';
import { DailySequencesRepository } from '@/domain/repositories/daily-sequences.repository';
import { OrderType } from '@/infra/database/typeorm/entities/OrderORM';
import { ProductORM } from '@/infra/database/typeorm/entities/ProductORM';
import { OrderORM } from '@/infra/database/typeorm/entities/OrderORM';
import { OrderJobName } from '@/domain/queue';

describe('OrderProcessor', () => {
  let ordersRepository: MockProxy<OrdersRepository>;
  let productsRepository: MockProxy<ProductsRepository>;
  let dailySequencesRepository: MockProxy<DailySequencesRepository>;
  let processor: OrderProcessor;

  beforeEach(() => {
    ordersRepository = mock<OrdersRepository>();
    productsRepository = mock<ProductsRepository>();
    dailySequencesRepository = mock<DailySequencesRepository>();
    processor = new OrderProcessor(
      ordersRepository,
      productsRepository,
      dailySequencesRepository,
    );
  });

  it('should process order job faillury when invalid handler', async () => {
    const jobData = {
      createdById: 1,
      orderType: OrderType.PICKUP,
      items: [{ productId: 'prod-uuid', quantity: 2 }],
    };
    const job = {
      id: 'job-id',
      data: jobData,
    } as Job;

    expect(processor.process(job)).rejects.toThrow(
      new Error(`No handler found for job: ${job.name}`),
    );
  });

  it('should process order job successfully', async () => {
    const jobData = {
      createdById: 1,
      orderType: OrderType.PICKUP,
      items: [{ productId: 'prod-uuid', quantity: 2 }],
    };
    const job = {
      id: 'job-id',
      name: OrderJobName.CREATE,
      data: jobData,
    } as Job;

    const productMock = new ProductORM({
      id: 'prod-uuid',
      price: 50.0,
    });

    productsRepository.findById.mockResolvedValue(productMock);
    dailySequencesRepository.getNextNumber.mockResolvedValue(1);
    ordersRepository.store.mockResolvedValue(
      new OrderORM({ id: 'order-uuid' }),
    );

    const result = await processor.process(job);

    expect(result).toEqual({ orderId: 'order-uuid' });
    expect(dailySequencesRepository.getNextNumber).toHaveBeenCalled();
    expect(productsRepository.findById).toHaveBeenCalledWith('prod-uuid');
    expect(ordersRepository.store).toHaveBeenCalledWith(
      expect.objectContaining({
        sequentialNumber: 1,
        totalAmount: 100.0,
      }),
    );
  });
});
