import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";

@Entity() 
export class Game {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("varchar", { length: 200 })
    title: string;

    @Column()
    genre: string;

    @Column("int")
    releaseYear: number;

    @Column({ default: false })
    played: boolean;

    @Column({ default: false })
    completed: boolean;

    
    //relationer
    //det finns inga relationer eftersom det bara finns en tabell
}
