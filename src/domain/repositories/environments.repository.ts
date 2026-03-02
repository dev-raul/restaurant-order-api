import { Injectable } from '@nestjs/common';
import { AsyncMaybe } from '@/core/logic/Maybe';
import { EnvironmentORM } from '@/infra/database/typeorm/entities';

@Injectable()
export abstract class EnvironmentsRepository {
  abstract findAll(): Promise<EnvironmentORM[]>;
  abstract findById(id: string): AsyncMaybe<EnvironmentORM>;
  abstract store(data: Partial<EnvironmentORM>): Promise<EnvironmentORM>;
  abstract updateById(
    id: string,
    data: Partial<EnvironmentORM>,
  ): Promise<EnvironmentORM>;
  abstract deleteById(id: string): Promise<void>;
}
