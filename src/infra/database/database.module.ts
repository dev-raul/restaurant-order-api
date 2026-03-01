import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DATABASE_CONFIG } from '@/config/database';
import { UsersRepository } from '@/domain/repositories/users.repository';
import { TypeOrmUsersRepository } from './typeorm/repositories/cms-users-repository';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: DATABASE_CONFIG.host,
      port: DATABASE_CONFIG.port,
      username: DATABASE_CONFIG.username,
      password: DATABASE_CONFIG.password,
      database: DATABASE_CONFIG.database,
      entities: [`${__dirname}/typeorm/entities/*.{js,ts}`],
      migrations: [
        `${__dirname}/typeorm/migrations/*.{js,ts}`,
        `${__dirname}/typeorm/seeds/*.{js,ts}`,
      ],
      migrationsRun: true,
    }),
  ],
  providers: [
    {
      provide: UsersRepository,
      useClass: TypeOrmUsersRepository,
    },
  ],
  exports: [UsersRepository],
})
export class DatabaseModule {}
