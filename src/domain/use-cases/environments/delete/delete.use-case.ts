import { Injectable } from '@nestjs/common';
import { EnvironmentsRepository } from '@/domain/repositories';
import { EnvironmentNotFoundError } from '@/domain/value-objects/errors';

@Injectable()
export class DeleteEnvironmentUseCase {
  constructor(private environmentsRepository: EnvironmentsRepository) {}

  async execute(id: string): Promise<void> {
    const environment = await this.environmentsRepository.findById(id);

    if (!environment) {
      throw new EnvironmentNotFoundError(id);
    }

    await this.environmentsRepository.deleteById(id);
  }
}
