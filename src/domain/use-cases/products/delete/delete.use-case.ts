import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '@/domain/repositories';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

@Injectable()
export class DeleteProductUseCase {
  constructor(private productsRepository: ProductsRepository) {}

  async execute(id: string): Promise<void> {
    const product = await this.productsRepository.findById(id);

    if (!product) throw new ProductNotFoundError(id);

    await this.productsRepository.deleteById(id);
  }
}
