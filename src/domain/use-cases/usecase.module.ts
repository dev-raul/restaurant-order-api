import { Module } from '@nestjs/common';

import { UseCaseAuthModule } from './auth/usecase-auth.module';
import { EnvironmentsUseCaseModule } from './environments/environments-usecase.module';
import { ProductsUseCaseModule } from './products/products-usecase.module';

@Module({
  imports: [
    UseCaseAuthModule,
    EnvironmentsUseCaseModule,
    ProductsUseCaseModule,
  ],
  exports: [
    UseCaseAuthModule,
    EnvironmentsUseCaseModule,
    ProductsUseCaseModule,
  ],
})
export class UseCaseModule {}
