import { mock, MockProxy } from 'jest-mock-extended';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { FindOneProductUseCase } from './find-one.use-case';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

describe('FindOneProductUseCase', () => {
  let repository: MockProxy<ProductsRepository>;
  let useCase: FindOneProductUseCase;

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
    useCase = new FindOneProductUseCase(repository);
  });

  it('should get a product by id', async () => {
    repository.findById.mockResolvedValue(productMock);
    const result = await useCase.execute('uuid');
    expect(result).toEqual(productMock);
    expect(repository.findById).toHaveBeenCalledWith('uuid');
  });

  it('should throw ProductNotFoundError if product does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(useCase.execute('invalid-uuid')).rejects.toThrow(
      ProductNotFoundError,
    );
  });
});
