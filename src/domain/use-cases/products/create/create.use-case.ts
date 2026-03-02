import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';

@Injectable()
export class CreateProductUseCase {
  constructor(private productsRepository: ProductsRepository) {}

  async execute(data: Partial<ProductORM>): Promise<ProductORM> {
    return this.productsRepository.store(data);
  }
}
