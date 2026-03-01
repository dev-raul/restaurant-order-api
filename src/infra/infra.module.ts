import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import { DatabaseModule } from './database/database.module';
import { LoggerModule } from './logger/logger.module';
import { HttpModule } from './http/http.module';
import { AuthGuard } from './auth/auth.guard';

@Module({
  imports: [DatabaseModule, LoggerModule, HttpModule],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
  exports: [DatabaseModule],
})
export class InfraModule {}
