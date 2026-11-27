import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity() 
export class Game {
    @PrimaryGeneratedColumn("uuid")
    id: number;

    @Column("varchar", { length: 200 })
    title: string;

    @Column()
    genre: string;

    @Column()
    releaseYear: number;

    @Column({ default: false })
    played: boolean;

    @Column({ default: false })
    completed: boolean;

}
