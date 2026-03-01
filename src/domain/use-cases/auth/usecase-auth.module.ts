import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from '@/config/jwt';

import { ServicesModule } from '@/infra/http/services/services.module';
import { DatabaseModule } from '@/infra/database/database.module';
import { UseCaseCreateSignIn } from './create-signin';

@Module({
  imports: [DatabaseModule, ServicesModule, JwtModule.register(jwtConfig)],
  providers: [UseCaseCreateSignIn],
  exports: [UseCaseCreateSignIn],
})
export class UseCaseAuthModule {}
