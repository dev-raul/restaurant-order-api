import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { OrdersRepository } from '@/domain/repositories/orders.repository';
import { OrderORM } from '../entities';

@Injectable()
export class TypeOrmOrdersRepository
  extends Repository<OrderORM>
  implements OrdersRepository
{
  constructor(private dataSource: DataSource) {
    super(OrderORM, dataSource.createEntityManager());
  }

  async store(data: Partial<OrderORM>): Promise<OrderORM> {
    const order = this.create(data);
    return this.save(order);
  }

  async findById(id: string): Promise<OrderORM | null> {
    return this.findOne({
      where: { id },
      relations: ['items', 'items.product', 'customer', 'createdBy'],
    });
  }
}
