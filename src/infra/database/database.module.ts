import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DATABASE_CONFIG } from '@/config/database';
import { UsersRepository } from '@/domain/repositories/users.repository';
import { TypeOrmUsersRepository } from './typeorm/repositories/users-repository';
import { EnvironmentsRepository } from '@/domain/repositories/environments.repository';
import { TypeOrmEnvironmentsRepository } from './typeorm/repositories/environments-repository';
import { ProductsRepository } from '@/domain/repositories/products.repository';
import { TypeOrmProductsRepository } from './typeorm/repositories/products-repository';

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
    {
      provide: EnvironmentsRepository,
      useClass: TypeOrmEnvironmentsRepository,
    },
    {
      provide: ProductsRepository,
      useClass: TypeOrmProductsRepository,
    },
  ],
  exports: [UsersRepository, EnvironmentsRepository, ProductsRepository],
})
export class DatabaseModule {}
