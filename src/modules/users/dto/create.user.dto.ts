import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastname: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

}