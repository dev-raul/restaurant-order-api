import { Injectable } from '@nestjs/common';
import { AsyncMaybe } from '@/core/logic/Maybe';
import { ProductORM } from '@/infra/database/typeorm/entities';

@Injectable()
export abstract class ProductsRepository {
  abstract findAll(): Promise<ProductORM[]>;
  abstract findById(id: string): AsyncMaybe<ProductORM>;
  abstract store(data: Partial<ProductORM>): Promise<ProductORM>;
  abstract updateById(
    id: string,
    data: Partial<ProductORM>,
  ): Promise<ProductORM>;
  abstract deleteById(id: string): Promise<void>;
}
