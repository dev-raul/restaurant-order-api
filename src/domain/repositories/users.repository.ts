import { Injectable } from '@nestjs/common';
import { AsyncMaybe } from '@/core/logic/Maybe';
import { UserORM } from '@/infra/database/typeorm/entities';

@Injectable()
export abstract class UsersRepository {
  abstract findByEmail(email: string): AsyncMaybe<UserORM>;
}
