import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  // API versioning - Good habbit for expanding the API in the future
  app.setGlobalPrefix('api/v1', {
    exclude: ['health'],
  });

  await app.listen(process.env.PORT ?? 3007, '0.0.0.0');
}
bootstrap();
