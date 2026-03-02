import { mock, MockProxy } from 'jest-mock-extended';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { FindAllEnvironmentsUseCase } from './find-all.use-case';

describe('FindAllEnvironmentsUseCase', () => {
  let repository: MockProxy<EnvironmentsRepository>;
  let useCase: FindAllEnvironmentsUseCase;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(() => {
    repository = mock<EnvironmentsRepository>();
    useCase = new FindAllEnvironmentsUseCase(repository);
  });

  it('should list environments', async () => {
    repository.findAll.mockResolvedValue([environmentMock]);
    const result = await useCase.execute();
    expect(result).toEqual([environmentMock]);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
