import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiResponse, ApiTags, ApiOperation } from '@nestjs/swagger';
import {
  CreateProductUseCase,
  DeleteProductUseCase,
  FindOneProductUseCase,
  FindAllProductsUseCase,
  UpdateProductUseCase,
} from '@/domain/use-cases';
import { CreateProductBody } from './dto/create-product.dto';
import { UpdateProductBody } from './dto/update-product.dto';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(
    private findAllProductsUseCase: FindAllProductsUseCase,
    private findOneProductUseCase: FindOneProductUseCase,
    private createProductUseCase: CreateProductUseCase,
    private updateProductUseCase: UpdateProductUseCase,
    private deleteProductUseCase: DeleteProductUseCase,
  ) {}

  @ApiOperation({ summary: 'List all products' })
  @ApiResponse({ status: HttpStatus.OK })
  @Get()
  async list() {
    return this.findAllProductsUseCase.execute();
  }

  @ApiOperation({ summary: 'Get product by ID' })
  @ApiResponse({ status: HttpStatus.OK })
  @Get(':id')
  async get(@Param('id') id: string) {
    return this.findOneProductUseCase.execute(id);
  }

  @ApiOperation({ summary: 'Create new product' })
  @ApiResponse({ status: HttpStatus.CREATED })
  @Post()
  async create(@Body() body: CreateProductBody) {
    return this.createProductUseCase.execute(body);
  }

  @ApiOperation({ summary: 'Update product' })
  @ApiResponse({ status: HttpStatus.OK })
  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: UpdateProductBody) {
    return this.updateProductUseCase.execute(id, body);
  }

  @ApiOperation({ summary: 'Delete product' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteProductUseCase.execute(id);
  }
}
