import { IsString, IsInt, IsBoolean, IsNotEmpty, Min, MaxLength, Max } from "class-validator";

export class CreateGameDto {
    @IsString({ message: "Titeln måste vara en textsträng" })
    @IsNotEmpty({ message: "Du måste ange en titel" })
    @MaxLength(200)
    title: string;

    @IsString({ message: "Genren måste vara en textsträng" })
    @IsNotEmpty({ message: "Du måste ange minst en genre" })
    @MaxLength(200)
    genre: string;

    @IsInt({ message: "Årtalet måste vara ett heltal" })
    @IsNotEmpty({ message: "Du måste ange ett årtal" })
    @Max(9999, { message: "Årtalet måste innehålla exakt 4 siffror" })
    @Min(1900, { message: "Årtalet måste innehålla exakt 4 siffror" })
    releaseYear: number;

    @IsBoolean({ message: "Det här fältet måste vara antingen 'true' eller 'false'" })
    @IsNotEmpty({ message: "Du måste ange om du har spelat spelet" })
    played: boolean;

    @IsBoolean({ message: "Det här fältet måste vara antingen 'true' eller 'false'" })
    @IsNotEmpty({ message: "Du måste ange om du har spelat klart spelet" })
    completed: boolean;
}
