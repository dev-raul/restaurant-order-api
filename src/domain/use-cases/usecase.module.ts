import { Module } from '@nestjs/common';

import { UseCaseAuthModule } from './auth/usecase-auth.module';
import { EnvironmentsUseCaseModule } from './environments/environments-usecase.module';
import { ProductsUseCaseModule } from './products/products-usecase.module';
import { OrdersUseCaseModule } from './orders/orders-usecase.module';

@Module({
  imports: [
    UseCaseAuthModule,
    EnvironmentsUseCaseModule,
    ProductsUseCaseModule,
    OrdersUseCaseModule,
  ],
  exports: [
    UseCaseAuthModule,
    EnvironmentsUseCaseModule,
    ProductsUseCaseModule,
    OrdersUseCaseModule,
  ],
})
export class UseCaseModule {}
