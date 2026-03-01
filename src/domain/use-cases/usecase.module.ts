import { Module } from '@nestjs/common';

import { UseCaseAuthModule } from './auth/usecase-auth.module';

@Module({
  imports: [UseCaseAuthModule],
  exports: [UseCaseAuthModule],
})
export class UseCaseModule {}
