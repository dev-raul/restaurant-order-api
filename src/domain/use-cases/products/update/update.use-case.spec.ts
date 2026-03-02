import { mock, MockProxy } from 'jest-mock-extended';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { UpdateProductUseCase } from './update.use-case';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

describe('UpdateProductUseCase', () => {
  let repository: MockProxy<ProductsRepository>;
  let useCase: UpdateProductUseCase;

  const productMock = new ProductORM({
    id: 'uuid',
    environmentId: 'env-uuid',
    name: 'Test Product',
    price: 10.5,
    preparationTimeMinutes: 15,
    active: true,
  });

  beforeEach(() => {
    repository = mock<ProductsRepository>();
    useCase = new UpdateProductUseCase(repository);
  });

  it('should update a product', async () => {
    const data = { name: 'Updated Name' };
    repository.findById.mockResolvedValue(productMock);
    repository.updateById.mockResolvedValue(productMock);
    const result = await useCase.execute('uuid', data);
    expect(result).toEqual(productMock);
    expect(repository.findById).toHaveBeenCalledWith('uuid');
    expect(repository.updateById).toHaveBeenCalledWith('uuid', data);
  });

  it('should throw ProductNotFoundError if product does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(
      useCase.execute('invalid-uuid', { name: 'New Name' }),
    ).rejects.toThrow(ProductNotFoundError);
  });
});
