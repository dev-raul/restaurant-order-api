import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from '@/config/jwt';

import { UseCaseModule } from '@/domain/use-cases/usecase.module';
import { ServicesModule } from './services/services.module';
import { DatabaseModule } from '../database/database.module';
import { HealthController } from './controllers/health/health.controller';
import { AuthController } from './controllers/auth/auth.controller';

@Module({
  imports: [
    DatabaseModule,
    JwtModule.register(jwtConfig),
    ServicesModule,
    UseCaseModule,
  ],
  controllers: [HealthController, AuthController],
  providers: [],
  exports: [],
})
export class HttpModule {}
