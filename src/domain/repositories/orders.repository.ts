import { Injectable } from '@nestjs/common';
import { OrderORM } from '@/infra/database/typeorm/entities';

@Injectable()
export abstract class OrdersRepository {
  abstract store(order: Partial<OrderORM>): Promise<OrderORM>;
  abstract findById(id: string): Promise<OrderORM | null>;
}
