import { Module } from '@nestjs/common';
import { DatabaseModule } from '@/infra/database/database.module';
import { CreateEnvironmentUseCase } from './create/create.use-case';
import { DeleteEnvironmentUseCase } from './delete/delete.use-case';
import { FindOneEnvironmentUseCase } from './find-one/find-one.use-case';
import { FindAllEnvironmentsUseCase } from './find-all/find-all.use-case';
import { UpdateEnvironmentUseCase } from './update/update.use-case';

@Module({
  imports: [DatabaseModule],
  providers: [
    CreateEnvironmentUseCase,
    DeleteEnvironmentUseCase,
    FindOneEnvironmentUseCase,
    FindAllEnvironmentsUseCase,
    UpdateEnvironmentUseCase,
  ],
  exports: [
    CreateEnvironmentUseCase,
    DeleteEnvironmentUseCase,
    FindOneEnvironmentUseCase,
    FindAllEnvironmentsUseCase,
    UpdateEnvironmentUseCase,
  ],
})
export class EnvironmentsUseCaseModule {}
