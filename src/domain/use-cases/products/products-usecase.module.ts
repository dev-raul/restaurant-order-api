import { Module } from '@nestjs/common';
import { DatabaseModule } from '@/infra/database/database.module';
import { CreateProductUseCase } from './create/create.use-case';
import { DeleteProductUseCase } from './delete/delete.use-case';
import { FindOneProductUseCase } from './find-one/find-one.use-case';
import { FindAllProductsUseCase } from './find-all/find-all.use-case';
import { UpdateProductUseCase } from './update/update.use-case';

@Module({
  imports: [DatabaseModule],
  providers: [
    CreateProductUseCase,
    DeleteProductUseCase,
    FindOneProductUseCase,
    FindAllProductsUseCase,
    UpdateProductUseCase,
  ],
  exports: [
    CreateProductUseCase,
    DeleteProductUseCase,
    FindOneProductUseCase,
    FindAllProductsUseCase,
    UpdateProductUseCase,
  ],
})
export class ProductsUseCaseModule {}
