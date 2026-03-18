import { Body, Controller, Post, HttpStatus } from '@nestjs/common';
import { ApiResponse, ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateOrderUseCase } from '@/domain/use-cases/orders/create-order.use-case';
import { CreateOrderBody } from './dto/create-order-body';
import { CurrentUser } from '@/infra/auth/current-user';
import type { AuthUser } from '@/infra/auth/auth-user';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private createOrderUseCase: CreateOrderUseCase) {}

  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({
    status: HttpStatus.ACCEPTED,
    description: 'Order creation job added to queue',
  })
  @Post()
  async create(@Body() body: CreateOrderBody, @CurrentUser() user: AuthUser) {
    return this.createOrderUseCase.execute({
      ...body,
      createdById: user.sub,
    });
  }
}
