import { Module } from '@nestjs/common';
import { HealthController } from './health/health/health.controller';
import { PrismaModule } from './prisma/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthenticationModule } from './authentication/authentication.module';
import { UsersService } from './users/users.service';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Just for local development testing, in production we will use the environment variables from the container
      envFilePath: '../.env',
    }),
    PrismaModule,
    AuthenticationModule,
    UsersModule,
  ],
  controllers: [HealthController],
  providers: [UsersService],
})
export class AppModule {}
