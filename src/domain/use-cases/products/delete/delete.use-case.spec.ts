import { mock, MockProxy } from 'jest-mock-extended';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { DeleteProductUseCase } from './delete.use-case';
import { ProductNotFoundError } from '@/domain/value-objects/errors';

describe('DeleteProductUseCase', () => {
  let repository: MockProxy<ProductsRepository>;
  let useCase: DeleteProductUseCase;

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
    useCase = new DeleteProductUseCase(repository);
  });

  it('should delete a product', async () => {
    repository.findById.mockResolvedValue(productMock);
    repository.deleteById.mockResolvedValue();
    await useCase.execute('uuid');
    expect(repository.findById).toHaveBeenCalledWith('uuid');
    expect(repository.deleteById).toHaveBeenCalledWith('uuid');
  });

  it('should throw ProductNotFoundError if product does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(useCase.execute('invalid-uuid')).rejects.toThrow(
      ProductNotFoundError,
    );
  });
});
