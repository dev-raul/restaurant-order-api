import { mock, MockProxy } from 'jest-mock-extended';
import { ProductsRepository } from '@/domain/repositories';
import { ProductORM } from '@/infra/database/typeorm/entities';
import { FindAllProductsUseCase } from './find-all.use-case';

describe('FindAllProductsUseCase', () => {
  let repository: MockProxy<ProductsRepository>;
  let useCase: FindAllProductsUseCase;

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
    useCase = new FindAllProductsUseCase(repository);
  });

  it('should list products', async () => {
    repository.findAll.mockResolvedValue([productMock]);
    const result = await useCase.execute();
    expect(result).toEqual([productMock]);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
