import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateTaskDto {

  @IsString({ message: 'El nombre debe ser texto' })
  @IsOptional()
  @MinLength(3)
  @MaxLength(100)
  @ApiProperty({ example: "Comprar leche", required: false })
  name?: string;

  @IsString({ message: 'La descripción debe ser texto' })
  @IsOptional()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ example: "Ir a la tienda", required: false })
  description?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ example: false, required: false })
  priority?: boolean;
}