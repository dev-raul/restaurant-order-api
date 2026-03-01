import { UserORM } from '@/infra/database/typeorm/entities';

export const userMock: UserORM = {
  id: 1,
  email: 'test@mail.com',
  password: 'password',
  active: true,
  name: 'User',
};
