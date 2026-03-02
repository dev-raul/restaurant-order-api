import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

@Injectable()
export class UpdateProductUseCase {
  constructor(private productsRepository: ProductsRepository) {}

  async execute(id: string, data: Partial<ProductORM>): Promise<ProductORM> {
    const product = await this.productsRepository.findById(id);

    if (!product) throw new ProductNotFoundError(id);

    return this.productsRepository.updateById(id, data);
  }
}
