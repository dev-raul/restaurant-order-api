import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';

@Injectable()
export class FindAllProductsUseCase {
  constructor(private productsRepository: ProductsRepository) {}

  async execute(): Promise<ProductORM[]> {
    // TODO: Adicionar cache para evitar consultas repetidas
    return this.productsRepository.findAll();
  }
}
