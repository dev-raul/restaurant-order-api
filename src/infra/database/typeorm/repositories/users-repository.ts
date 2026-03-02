import { UsersRepository } from '@/domain/repositories/users.repository';
import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { UserORM } from '../entities';
import { AsyncMaybe } from '@/core/logic/Maybe';

@Injectable()
export class TypeOrmUsersRepository
  extends Repository<UserORM>
  implements UsersRepository
{
  constructor(readonly dataSource: DataSource) {
    super(UserORM, dataSource.createEntityManager());
  }

  async findByEmail(email: string): AsyncMaybe<UserORM> {
    const user = await this.findOne({
      where: {
        email,
      },
    });

    if (!(user && user.active)) return null;

    return user;
  }
}
