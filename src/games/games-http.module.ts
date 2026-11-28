import { Module } from "@nestjs/common";
import { GamesModule } from "./games.module.js";
import { GamesController } from "./games.controller.js";
import { GamesService } from "./games.service.js";

@Module({
    imports: [GamesModule],
    controllers: [GamesController],
    providers: [GamesService]
})

export class GameHttpModule {}

