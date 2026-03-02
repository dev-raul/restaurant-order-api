import { Injectable } from '@nestjs/common';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';

@Injectable()
export class CreateEnvironmentUseCase {
  constructor(private environmentsRepository: EnvironmentsRepository) {}

  async execute(data: Partial<EnvironmentORM>): Promise<EnvironmentORM> {
    return this.environmentsRepository.store(data);
  }
}
