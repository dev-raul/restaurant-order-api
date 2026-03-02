import { mock, MockProxy } from 'jest-mock-extended';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { DeleteEnvironmentUseCase } from './delete.use-case';
import { EnvironmentNotFoundError } from '@/domain/value-objects/errors';

describe('DeleteEnvironmentUseCase', () => {
  let repository: MockProxy<EnvironmentsRepository>;
  let useCase: DeleteEnvironmentUseCase;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(() => {
    repository = mock<EnvironmentsRepository>();
    useCase = new DeleteEnvironmentUseCase(repository);
  });

  it('should delete an environment', async () => {
    repository.findById.mockResolvedValue(environmentMock);
    repository.deleteById.mockResolvedValue();
    await useCase.execute('uuid');
    expect(repository.findById).toHaveBeenCalledWith('uuid');
    expect(repository.deleteById).toHaveBeenCalledWith('uuid');
  });

  it('should throw EnvironmentNotFoundError if environment does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(useCase.execute('invalid-uuid')).rejects.toThrow(
      EnvironmentNotFoundError,
    );
  });
});
