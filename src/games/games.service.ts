import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDto } from './dto/create-game.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from './entities/game.entity.js';

@Injectable()
export class GamesService {
  constructor (@InjectRepository(Game) private gamesRepository: Repository<Game>) {}

  //POST
  create(createGameDto: CreateGameDto) {
    const game = this.gamesRepository.create(createGameDto);

    //.save = sparar det nya i databasen
    return this.gamesRepository.save(game);
  }


  //GET
  findAll() {
    return this.gamesRepository.find();
  }

  //async för att man måste vänta på svaret från databasen
  async findOne(id: number) {
    const game = await this.gamesRepository.findOneBy({ id });

    //validering om spelet inte finns
    if(!game) {
      throw new NotFoundException("Spelet hittades inte");
    }

    return game;
  }


  //PATCH
  async update(id: number, updateGameDto: UpdateGameDto) {
    const game = await this.gamesRepository.findOneBy({ id });

    //validering om spelet inte finns
    if(!game) {
      throw new NotFoundException("Spelet hittades inte");
    }

    Object.assign(game, updateGameDto);

    //sparar det uppdaterade i databasen
    return this.gamesRepository.save(game);
  }


  //DELETE
  async remove(id: number) {
    const result = await this.gamesRepository.delete({ id });

    //validering, om noll rader påverkas dvs om id:t inte hittas
    if(result.affected === 0) {

      throw new NotFoundException("Spelet hittades inte");
    }

     return { message: "Spelet har tagits bort" };
  }
}
