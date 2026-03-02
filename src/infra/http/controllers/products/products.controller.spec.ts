import { ProductsController } from './products.controller';
import {
  CreateProductUseCase,
  DeleteProductUseCase,
  FindOneProductUseCase,
  FindAllProductsUseCase,
  UpdateProductUseCase,
} from '@/domain/use-cases/products';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { mock, MockProxy } from 'jest-mock-extended';

describe('ProductsController', () => {
  let controller: ProductsController;
  let findAllProductsUseCase: MockProxy<FindAllProductsUseCase>;
  let findOneProductUseCase: MockProxy<FindOneProductUseCase>;
  let createProductUseCase: MockProxy<CreateProductUseCase>;
  let updateProductUseCase: MockProxy<UpdateProductUseCase>;
  let deleteProductUseCase: MockProxy<DeleteProductUseCase>;

  const productMock = new ProductORM({
    id: 'uuid',
    environmentId: 'env-uuid',
    name: 'Test Product',
    price: 10.5,
    preparationTimeMinutes: 15,
    active: true,
  });

  beforeEach(async () => {
    findAllProductsUseCase = mock<FindAllProductsUseCase>();
    findOneProductUseCase = mock<FindOneProductUseCase>();
    createProductUseCase = mock<CreateProductUseCase>();
    updateProductUseCase = mock<UpdateProductUseCase>();
    deleteProductUseCase = mock<DeleteProductUseCase>();

    controller = new ProductsController(
      findAllProductsUseCase,
      findOneProductUseCase,
      createProductUseCase,
      updateProductUseCase,
      deleteProductUseCase,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should list products', async () => {
    findAllProductsUseCase.execute.mockResolvedValue([productMock]);
    const result = await controller.list();
    expect(result).toEqual([productMock]);
    expect(findAllProductsUseCase.execute).toHaveBeenCalled();
  });

  it('should get a product', async () => {
    findOneProductUseCase.execute.mockResolvedValue(productMock);
    const result = await controller.get('uuid');
    expect(result).toEqual(productMock);
    expect(findOneProductUseCase.execute).toHaveBeenCalledWith('uuid');
  });

  it('should create a product', async () => {
    const data = {
      name: 'New Product',
      environmentId: 'env-uuid',
      price: 10,
      preparationTimeMinutes: 15,
    };
    createProductUseCase.execute.mockResolvedValue(productMock);
    const result = await controller.create(data);
    expect(result).toEqual(productMock);
    expect(createProductUseCase.execute).toHaveBeenCalledWith(data);
  });

  it('should update a product', async () => {
    const data = { name: 'Updated Name' };
    updateProductUseCase.execute.mockResolvedValue(productMock);
    const result = await controller.update('uuid', data);
    expect(result).toEqual(productMock);
    expect(updateProductUseCase.execute).toHaveBeenCalledWith('uuid', data);
  });

  it('should delete a product', async () => {
    deleteProductUseCase.execute.mockResolvedValue(undefined);
    await controller.delete('uuid');
    expect(deleteProductUseCase.execute).toHaveBeenCalledWith('uuid');
  });
});
