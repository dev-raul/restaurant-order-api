import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

@Injectable()
export class FindOneProductUseCase {
  constructor(private productsRepository: ProductsRepository) {}

  async execute(id: string): Promise<ProductORM> {
    const product = await this.productsRepository.findById(id);

    if (!product) throw new ProductNotFoundError(id);

    return product;
  }
}
