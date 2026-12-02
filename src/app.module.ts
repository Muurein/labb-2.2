import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { GamesModule } from './games/games.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './games/entities/game.entity.js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.

    // Läser in variabler från .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'labb-2.2',
    }),
    GamesModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      ssl: {
        ca: readFileSync(
          join(process.cwd(), 'certs', 'MysqlflexGlobalRootCA.crt.pem'),
        ),
        rejectUnauthorized: true,
      },
      entities: [Game],
      synchronize: true
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
