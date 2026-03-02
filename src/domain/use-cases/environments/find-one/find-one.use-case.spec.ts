import { mock, MockProxy } from 'jest-mock-extended';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { FindOneEnvironmentUseCase } from './find-one.use-case';
import { EnvironmentNotFoundError } from '@/domain/value-objects/errors';

describe('FindOneEnvironmentUseCase', () => {
  let repository: MockProxy<EnvironmentsRepository>;
  let useCase: FindOneEnvironmentUseCase;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(() => {
    repository = mock<EnvironmentsRepository>();
    useCase = new FindOneEnvironmentUseCase(repository);
  });

  it('should get an environment by id', async () => {
    repository.findById.mockResolvedValue(environmentMock);
    const result = await useCase.execute('uuid');
    expect(result).toEqual(environmentMock);
    expect(repository.findById).toHaveBeenCalledWith('uuid');
  });

  it('should throw EnvironmentNotFoundError if environment does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(useCase.execute('invalid-uuid')).rejects.toThrow(
      EnvironmentNotFoundError,
    );
  });
});
