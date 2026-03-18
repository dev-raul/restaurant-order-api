import { mock, MockProxy } from 'jest-mock-extended';
import { Queue } from 'bullmq';
import { CreateOrderUseCase } from './create-order.use-case';
import { OrderType } from '@/infra/database/typeorm/entities/OrderORM';
import { OrderJobName } from '@/domain/queue';

describe('CreateOrderUseCase', () => {
  let orderQueue: MockProxy<Queue>;
  let useCase: CreateOrderUseCase;

  beforeEach(() => {
    orderQueue = mock<Queue>();
    useCase = new CreateOrderUseCase(orderQueue);
  });

  it('should add a job to the order queue', async () => {
    const request = {
      createdById: 1,
      orderType: OrderType.PICKUP,
      items: [{ productId: 'prod-uuid', quantity: 2 }],
    };

    orderQueue.add.mockResolvedValue({ id: 'job-id' } as any);

    const result = await useCase.execute(request);

    expect(result).toEqual({ jobId: 'job-id' });
    expect(orderQueue.add).toHaveBeenCalledWith(
      OrderJobName.CREATE,
      request,
      expect.any(Object),
    );
  });
});
