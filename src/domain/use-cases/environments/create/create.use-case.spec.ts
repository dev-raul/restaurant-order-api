import { mock, MockProxy } from 'jest-mock-extended';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { CreateEnvironmentUseCase } from './create.use-case';

describe('CreateEnvironmentUseCase', () => {
  let repository: MockProxy<EnvironmentsRepository>;
  let useCase: CreateEnvironmentUseCase;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(() => {
    repository = mock<EnvironmentsRepository>();
    useCase = new CreateEnvironmentUseCase(repository);
  });

  it('should create an environment', async () => {
    const data = { name: 'New Environment' };
    repository.store.mockResolvedValue(environmentMock);
    const result = await useCase.execute(data);
    expect(result).toEqual(environmentMock);
    expect(repository.store).toHaveBeenCalledWith(data);
  });
});
