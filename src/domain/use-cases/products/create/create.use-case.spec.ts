import { mock, MockProxy } from 'jest-mock-extended';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { CreateProductUseCase } from './create.use-case';

describe('CreateProductUseCase', () => {
  let repository: MockProxy<ProductsRepository>;
  let useCase: CreateProductUseCase;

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
    useCase = new CreateProductUseCase(repository);
  });

  it('should create a product', async () => {
    const data = { name: 'New Product' };
    repository.store.mockResolvedValue(productMock);
    const result = await useCase.execute(data);
    expect(result).toEqual(productMock);
    expect(repository.store).toHaveBeenCalledWith(data);
  });
});
