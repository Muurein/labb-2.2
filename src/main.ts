import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module.js';
import { NestNodeApplication, NodeAdapter } from '@nestjs/platform-node';

async function bootstrap() {

  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter()
  );

  //pipe för validering
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT ?? "0.0.0.0");
}
await bootstrap();
