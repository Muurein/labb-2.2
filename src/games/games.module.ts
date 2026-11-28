import { Module } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { GamesController } from './games.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Game])],
  exports: [TypeOrmModule],
  controllers: [GamesController],
  providers: [GamesService],
})
export class GamesModule {}
