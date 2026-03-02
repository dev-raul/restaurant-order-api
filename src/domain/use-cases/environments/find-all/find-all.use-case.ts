import { Injectable } from '@nestjs/common';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';

@Injectable()
export class FindAllEnvironmentsUseCase {
  constructor(private environmentsRepository: EnvironmentsRepository) {}

  async execute(): Promise<EnvironmentORM[]> {
    return this.environmentsRepository.findAll();
  }
}
