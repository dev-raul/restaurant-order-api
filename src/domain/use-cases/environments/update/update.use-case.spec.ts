import { mock, MockProxy } from 'jest-mock-extended';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { UpdateEnvironmentUseCase } from './update.use-case';
import { EnvironmentNotFoundError } from '@/domain/value-objects/errors';

describe('UpdateEnvironmentUseCase', () => {
  let repository: MockProxy<EnvironmentsRepository>;
  let useCase: UpdateEnvironmentUseCase;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(() => {
    repository = mock<EnvironmentsRepository>();
    useCase = new UpdateEnvironmentUseCase(repository);
  });

  it('should update an environment', async () => {
    const data = { name: 'Updated Name' };
    repository.findById.mockResolvedValue(environmentMock);
    repository.updateById.mockResolvedValue(environmentMock);
    const result = await useCase.execute('uuid', data);
    expect(result).toEqual(environmentMock);
    expect(repository.findById).toHaveBeenCalledWith('uuid');
    expect(repository.updateById).toHaveBeenCalledWith('uuid', data);
  });

  it('should throw EnvironmentNotFoundError if environment does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(
      useCase.execute('invalid-uuid', { name: 'New Name' }),
    ).rejects.toThrow(EnvironmentNotFoundError);
  });
});
