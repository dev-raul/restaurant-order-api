import { Injectable } from '@nestjs/common';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';
import { EnvironmentNotFoundError } from '@/domain/value-objects/errors';

@Injectable()
export class UpdateEnvironmentUseCase {
  constructor(private environmentsRepository: EnvironmentsRepository) {}

  async execute(
    id: string,
    data: Partial<EnvironmentORM>,
  ): Promise<EnvironmentORM> {
    const environment = await this.environmentsRepository.findById(id);

    if (!environment) {
      throw new EnvironmentNotFoundError(id);
    }

    return this.environmentsRepository.updateById(id, data);
  }
}
