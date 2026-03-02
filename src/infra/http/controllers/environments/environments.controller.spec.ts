import { EnvironmentsController } from './environments.controller';
import {
  CreateEnvironmentUseCase,
  DeleteEnvironmentUseCase,
  FindOneEnvironmentUseCase,
  FindAllEnvironmentsUseCase,
  UpdateEnvironmentUseCase,
} from '@/domain/use-cases/environments';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { mock, MockProxy } from 'jest-mock-extended';

describe('EnvironmentsController', () => {
  let controller: EnvironmentsController;
  let findAllEnvironmentUseCase: MockProxy<FindAllEnvironmentsUseCase>;
  let findOneEnvironmentUseCase: MockProxy<FindOneEnvironmentUseCase>;
  let createEnvironmentUseCase: MockProxy<CreateEnvironmentUseCase>;
  let updateEnvironmentUseCase: MockProxy<UpdateEnvironmentUseCase>;
  let deleteEnvironmentUseCase: MockProxy<DeleteEnvironmentUseCase>;

  const environmentMock = new EnvironmentORM({
    id: 'uuid',
    name: 'Test Environment',
    description: 'Test Description',
    active: true,
  });

  beforeEach(async () => {
    findAllEnvironmentUseCase = mock<FindAllEnvironmentsUseCase>();
    findOneEnvironmentUseCase = mock<FindOneEnvironmentUseCase>();
    createEnvironmentUseCase = mock<CreateEnvironmentUseCase>();
    updateEnvironmentUseCase = mock<UpdateEnvironmentUseCase>();
    deleteEnvironmentUseCase = mock<DeleteEnvironmentUseCase>();

    controller = new EnvironmentsController(
      findAllEnvironmentUseCase,
      findOneEnvironmentUseCase,
      createEnvironmentUseCase,
      updateEnvironmentUseCase,
      deleteEnvironmentUseCase,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should list environments', async () => {
    findAllEnvironmentUseCase.execute.mockResolvedValue([environmentMock]);
    const result = await controller.list();
    expect(result).toEqual([environmentMock]);
    expect(findAllEnvironmentUseCase.execute).toHaveBeenCalled();
  });

  it('should get an environment', async () => {
    findOneEnvironmentUseCase.execute.mockResolvedValue(environmentMock);
    const result = await controller.get('uuid');
    expect(result).toEqual(environmentMock);
    expect(findOneEnvironmentUseCase.execute).toHaveBeenCalledWith('uuid');
  });

  it('should create an environment', async () => {
    const data = { name: 'New Environment' };
    createEnvironmentUseCase.execute.mockResolvedValue(environmentMock);
    const result = await controller.create(data);
    expect(result).toEqual(environmentMock);
    expect(createEnvironmentUseCase.execute).toHaveBeenCalledWith(data);
  });

  it('should update an environment', async () => {
    const data = { name: 'Updated Name' };
    updateEnvironmentUseCase.execute.mockResolvedValue(environmentMock);
    const result = await controller.update('uuid', data);
    expect(result).toEqual(environmentMock);
    expect(updateEnvironmentUseCase.execute).toHaveBeenCalledWith('uuid', data);
  });

  it('should delete an environment', async () => {
    deleteEnvironmentUseCase.execute.mockResolvedValue(undefined);
    await controller.delete('uuid');
    expect(deleteEnvironmentUseCase.execute).toHaveBeenCalledWith('uuid');
  });
});
