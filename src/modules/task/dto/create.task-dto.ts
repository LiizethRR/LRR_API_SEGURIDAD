import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateTaskDto {

  @IsString({ message: 'El nombre es requerido' })
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  @ApiProperty({ description: 'Nombre de la tarea', example: 'Comprar pan' })
  name: string;

  @IsString({ message: 'La descripción es requerida' })
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ description: 'Descripción de la tarea', example: 'Ir a la panadería y comprar pan' })
  description: string;

  @IsBoolean({ message: "La prioridad debe ser boolean" })
  @IsNotEmpty()
  @ApiProperty({ description: 'Prioridad de la tarea', example: true })
  priority: boolean;

  @IsNumber()
  @IsInt()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID del usuario', example: 1 })
  user_id: number;
}