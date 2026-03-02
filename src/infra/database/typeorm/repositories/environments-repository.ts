import { EnvironmentsRepository } from '@/domain/repositories/environments.repository';
import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { EnvironmentORM } from '../entities';
import { AsyncMaybe } from '@/core/logic/Maybe';

@Injectable()
export class TypeOrmEnvironmentsRepository
  extends Repository<EnvironmentORM>
  implements EnvironmentsRepository
{
  constructor(readonly dataSource: DataSource) {
    super(EnvironmentORM, dataSource.createEntityManager());
  }

  async findAll(): Promise<EnvironmentORM[]> {
    return this.find();
  }

  async findById(id: string): AsyncMaybe<EnvironmentORM> {
    return this.findOne({
      where: {
        id,
      },
    });
  }

  async store(data: Partial<EnvironmentORM>): Promise<EnvironmentORM> {
    const environment = this.create(data);
    return this.save(environment);
  }

  async updateById(
    id: string,
    data: Partial<EnvironmentORM>,
  ): Promise<EnvironmentORM> {
    await this.update(id, data);
    return this.findById(id) as Promise<EnvironmentORM>;
  }

  async deleteById(id: string): Promise<void> {
    await this.softDelete(id);
  }
}
