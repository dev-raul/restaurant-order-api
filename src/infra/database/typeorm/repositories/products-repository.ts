import { ProductsRepository } from '@/domain/repositories/products.repository';
import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ProductORM } from '../entities';
import { AsyncMaybe } from '@/core/logic/Maybe';

@Injectable()
export class TypeOrmProductsRepository
  extends Repository<ProductORM>
  implements ProductsRepository
{
  constructor(readonly dataSource: DataSource) {
    super(ProductORM, dataSource.createEntityManager());
  }

  async findAll(): Promise<ProductORM[]> {
    return this.find();
  }

  async findById(id: string): AsyncMaybe<ProductORM> {
    return this.findOne({
      where: {
        id,
      },
    });
  }

  async store(data: Partial<ProductORM>): Promise<ProductORM> {
    const product = this.create(data);
    return this.save(product);
  }

  async updateById(id: string, data: Partial<ProductORM>): Promise<ProductORM> {
    await this.update(id, data);
    return this.findById(id) as Promise<ProductORM>;
  }

  async deleteById(id: string): Promise<void> {
    await this.delete(id);
  }
}
